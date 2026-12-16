/**
 * One Shot Marketing: email alert for every website lead.
 *
 * The website saves each lead in Eazotel (as before) and, once Eazotel confirms it, sends a copy here.
 * This script emails it to info@oneshotmarketing.ca right away. Reply-To is the lead's email, so
 * pressing Reply in Gmail answers the lead directly.
 *
 * Set up once, signed in as info@oneshotmarketing.ca:
 *  1. Go to script.google.com, click New project, name it "Website lead alerts".
 *  2. Delete the sample code, paste this whole file, click Save.
 *  3. Click Deploy, New deployment, gear icon, Web app.
 *     Description: Lead alerts. Execute as: Me. Who has access: Anyone. Click Deploy.
 *  4. Approve the permission screen (it asks to send email as you).
 *  5. Copy the Web app URL (ends in /exec) and send it to us. We add it to the website.
 *
 * Safety: it only ever emails the TO address below, never an address from the form.
 * It ignores requests without the website's token, skips repeats of the same lead for 10 minutes,
 * and stops at 60 alerts an hour so a spam burst cannot flood the inbox.
 */
const TO = 'info@oneshotmarketing.ca';
const TOKEN = 'osm-lead-v1'; // Matches the website. Not a secret, it only filters out random requests.
const MAX_PER_HOUR = 60;

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.t !== TOKEN) return reply_('ignored');
    const clip = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B-\u001F]/g, '').trim().slice(0, max);
    const name = clip(d.Name || d.name, 100), email = clip(d.email, 254), phone = clip(d.Contact || d.phone, 30);
    const details = clip(d.Description || d.message, 3000), form = clip(d.form, 60), page = clip(d.page, 300);
    if (name.length < 2 || !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(email)) return reply_('bad');

    const cache = CacheService.getScriptCache();
    const count = Number(cache.get('alerts-this-hour') || 0);
    if (count >= MAX_PER_HOUR) return reply_('limit');
    const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, [email, phone, details].join('|'));
    const key = 'seen-' + Utilities.base64EncodeWebSafe(digest).slice(0, 40);
    if (cache.get(key)) return reply_('repeat');
    cache.put(key, '1', 600);
    cache.put('alerts-this-hour', String(count + 1), 3600);

    const when = Utilities.formatDate(new Date(), 'America/Toronto', 'EEE MMM d, h:mm a');
    const body = [
      'New lead from oneshotmarketing.ca (' + when + ', Toronto time)',
      '',
      'Name: ' + name,
      'Phone: ' + (phone || 'not given'),
      'Email: ' + email,
      'Details: ' + (details || 'none'),
      'Form: ' + (form || 'unknown'),
      'Page: ' + (page || 'unknown'),
      '',
      'Reply to this email to answer the lead directly. The lead is also saved in Eazotel.',
    ].join('\n');
    MailApp.sendEmail({
      to: TO,
      subject: 'New website lead: ' + name + (form ? ' (' + form + ')' : ''),
      body: body,
      replyTo: email,
      name: 'oneshotmarketing.ca',
    });
    return reply_('ok');
  } catch (err) {
    console.error(err);
    return reply_('error');
  }
}

/** Opening the URL in a browser shows this, so you can check the deployment is live. */
function doGet() {
  return reply_('Lead alerts are running.');
}

function reply_(text) {
  return ContentService.createTextOutput(text);
}
