
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const IMG = { tnc:'/assets/img/work-tnc-immigration.webp' };
  const X = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4"/></svg>';
  const V = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>';

  /* ---------- Content ---------- */
  const BEFORE = ['Enquiries sit in an inbox until someone checks','Staff answer the same questions every day','Clients call to ask where their file stands','Data copied by hand between spreadsheets','Backups depend on someone remembering'];
  const AFTER = ['Every enquiry gets an instant reply and lands in your CRM','An AI assistant handles common questions','Clients check their own status in a secure portal','Your tools share data, with one dashboard','Backups run on a schedule and are checked'];
  const STEPS = [
    ['Free audit','A 30-minute call to map how leads and daily tasks move through your business today.','You: one call'],
    ['Plan','A written plan that lists what to automate first, which tools to use, and the cost.','You: approve the plan'],
    ['Build and test','We set up the tools, build the automations and test every path before launch.','You: approve before launch'],
    ['Run and improve','We monitor, fix and improve every month, and send a plain-language report.','You: a monthly check-in']
  ];
  const AUTO = [
    { h:'Lead Capture and Follow-up', lead:'Every enquiry answered in minutes, sorted and followed up until it books or says no.',
      get:['Web forms and ad leads sent straight to your CRM','Instant email and text replies','Follow-up sequences that stop when a lead books','Booking links tied to your calendar'],
      replaces:['Checking inboxes for new leads','Copying contact details by hand','Remembering who to call back'] },
    { h:'AI Website Assistants', lead:'An assistant trained on your services, rules and pricing that answers questions and collects lead details.',
      get:['A knowledge bank written from your real answers','Lead details captured inside the chat','Handover to your team for complex cases','Monthly review of questions it could not answer'],
      replaces:['Staff answering the same questions daily','Missed enquiries after hours'] },
    { h:'CRM and Workflow Automation', lead:'Your client data in one place, with tasks and reminders created automatically.',
      get:['CRM setup and clean-up, including Salesforce','Pipelines that match your sales stages','Automatic tasks, reminders and hand-offs','Connections between your tools'],
      replaces:['Spreadsheets passed between staff','Tasks that live in someone’s head'] },
    { h:'Reporting Dashboards', lead:'One screen that shows leads, sources, costs and bookings, updated on its own.',
      get:['Lead and booking numbers by source','Ad spend next to results','Weekly email summaries'],
      replaces:['Building reports by hand every month','Guessing which ads work'] }
  ];
  const SOFT = [
    { h:'Client Portals', lead:'Give clients a secure place to check their status, so your team stops fielding update calls.',
      get:['Secure client login','Status timeline that staff update in one click','Connects to the systems you already use'], replaces:['Status calls and emails','Updates sent one by one'] },
    { h:'Calculators and Quote Tools', lead:'Let visitors check eligibility or get an estimate before they contact you.',
      get:['Eligibility, quote and cost calculators','Results that feed into lead capture','Built into your existing website'], replaces:['Unqualified calls','Manual quotes for every enquiry'] },
    { h:'Internal Tools and Dashboards', lead:'Simple tools that replace the spreadsheets and checklists your team juggles.',
      get:['Task and job tracking','Team dashboards','Admin panels for your data'], replaces:['Shared spreadsheets','Paper checklists'] }
  ];
  const IT = [
    ['Google Workspace Administration','Email, users, shared drives and security settings set up and managed for your domain.',['New staff set up quickly','Access removed when people leave','Domain and email security settings']],
    ['Cloud Backup','A second copy of your important files, on a schedule, with checks that it actually ran.',['Backups for Dropbox and Google Drive','Off-site storage','Monthly monitoring']],
    ['Website Hosting and Care','Your site hosted, updated, backed up and fixed when something breaks.',['Hosting setup and management','Updates and security fixes','Content changes on request']],
    ['CRM Setup and Support','A CRM configured for how you sell, with your team trained to use it.',['Salesforce and other CRMs','Data import and clean-up','Ongoing admin support']]
  ];
  const MKT = [
    { h:'Meta and Google Ads', lead:'Campaigns built around one goal: qualified enquiries at a cost per lead you can afford.',
      get:['Campaign strategy and setup','Ad creatives and copy','Landing pages built for each offer','Weekly testing and optimization'], measure:['Cost per lead','Booked calls and sales','Return on ad spend'] },
    { h:'SEO and Local SEO', lead:'Show up on Google and in the map pack when people nearby search for what you do.',
      get:['Google Business Profile optimization','On-page and technical SEO','Location and service pages','Monthly SEO report'], measure:['Search and map pack rankings','Calls and direction requests','Organic leads'] },
    { h:'Social Media Management', lead:'Content that keeps your brand in front of buyers and builds trust before they call.',
      get:['Monthly content calendar','Reels, carousels and graphics','Posting and scheduling','Paid boosts for top posts'], measure:['Reach and engagement','Enquiries from social','Follower growth'] },
    { h:'Websites and Landing Pages', lead:'Fast, mobile-first websites built to turn visitors into enquiries.',
      get:['Custom design in your brand','Forms connected to your CRM','Calculators and booking tools','Hosting and monthly care'], measure:['Conversion rate','Page speed','Form and call enquiries'] },
    { h:'Branding and Creative', lead:'A look people remember, used the same way across ads, social and print.',
      get:['Logo and brand kit','Ad and social creatives','Brochures and print files','Short-form video'], measure:['One consistent brand everywhere','Faster creative turnaround'] },
    { h:'Compliance-aware Marketing', lead:'Ads and content for regulated fields, checked against the rules before they go out.',
      get:['Immigration ads that follow CICC rules','Mortgage content with FSRA disclosures','Insurance and dental content checked for prohibited claims'], measure:['Every claim reviewed before launch','Licence numbers and disclosures in place'] }
  ];
  const SVC_MKT = [
    ['Meta and Google Ads','Campaigns tracked to cost per lead'],
    ['SEO and Google Business Profile','Rank in search and the map pack'],
    ['Social Media and Content','Reels, posts and carousels that build trust'],
    ['Websites and Landing Pages','Fast pages built to convert'],
    ['Branding and Creative','Logos, brand kits and ad creatives'],
    ['Compliance-aware Marketing','Ads checked for CICC, FSRA and dental rules']
  ];
  const SVC_AUTO = [
    ['AI assistants and chatbots','Answer questions and capture leads around the clock'],
    ['Lead follow-up automation','Email and text replies in minutes'],
    ['CRM and sales pipelines','Every lead tracked, nothing forgotten'],
    ['Workflow and task automation','Reminders, hand-offs and data entry done for you'],
    ['Client portals and calculators','Self-serve tools that cut phone calls'],
    ['Reporting dashboards','Leads, costs and bookings on one screen']
  ];
  const SYSTEM = [
    ['Attract','Marketing','Ads, SEO and social media bring the right people to you.',['Meta Ads','Google Ads','SEO','Social media']],
    ['Capture','Marketing','Landing pages, AI assistants and forms turn visits into leads.',['Landing pages','AI assistant','Calculators']],
    ['Convert','Automation','Instant replies and follow-ups book the lead before a competitor calls.',['Email and text','CRM','Online booking']],
    ['Run and grow','Automation','Workflows handle the busywork and dashboards show what works.',['Workflows','Dashboards','Monthly review']]
  ];
  /* Clients: approved:true shows in the launch view. Clients who asked not to be named are never added here. */
  const CLIENT_GROUPS = [
    { name:'Immigration and Education Consulting', count:'45+', big:true, clients:[['TNC Immigration',true],['Destination Gateway Immigration'],['Point B Immigration'],['Commune One Immigration'],['ICC Immigration'],['Azmin Immigration'],['Red Step Immigration'],['Karnal Consultancy'],['Makland Immigration'],['Argus Immigration'],['Sand2snow Immigration'],['Pan Pacific Immigration'],['Red Chase Immigration']] },
    { name:'Restaurants and Hospitality', count:'8', clients:[['Chilli N Chopsticks'],['IK Bar'],['Shake and Grill'],['Firki Indian Restaurant'],['Jeera Truly Indian'],['Bollywood Taste'],['Malang'],['Dal Roti']] },
    { name:'Construction and Renovation', count:'7', clients:[['TDOT Group'],['Valente Infrastructure'],['SHG Renovations'],['PBN Construction'],['Effective Renovations'],['AD Painting'],['Majhail Construction']] },
    { name:'Insurance and Financial Services', count:'6', clients:[['Insured By Rishi'],['Care Insurance']] },
    { name:'Healthcare and Dental', count:'2', clients:[['City South Dental'],['Duo Dental']] },
    { name:'Mortgage, Accounting and More', count:'', clients:[['S2 Mortgage Group'],['HK Accounting'],['Maverik Solutions'],['RANKEASE'],['Unnaggi Films'],['Wolf Social']] }
  ];
  const TECH = [
    ['Advertising and Analytics',['Meta Ads Manager','Google Ads','Google Analytics 4','Google Tag Manager','Google Business Profile','Microsoft Clarity']],
    ['AI and Automation',['Claude','ChatGPT','Custom AI assistants','Google Veo','Webhook and API integrations']],
    ['Web and Software',['Next.js','React','Node.js','PHP','HTML, CSS and JavaScript','GitHub','Vercel']],
    ['CRM, Cloud and IT',['Salesforce','Google Workspace','Dropbox','Wasabi Cloud Storage','Hostinger']],
    ['Content and Video',['CapCut','Google Flow']]
  ];
  /* Awards: add only with proof (certificate, listing URL or letter). status 'verified' shows at launch. */
  const AWARDS = [];
  /* status: 'verified' shows always. 'pending' shows only in the preview view. */
  /* Client results. Figures supplied by One Shot Marketing. Keep the source record for each before launch. */
  const CAMPUS_LEADS = '2,100+';
  const RESULTS = [
    { client:'TNC Immigration', logo:'/assets/img/client-tnc-immigration.webp', industry:'Immigration consultancy', metric:'650+', unit:'leads every month from organic search', service:'SEO and organic growth', feature:true, status:'verified' },
    { client:'Campus Destination', logo:'/assets/img/client-campus-destination.webp', industry:'Education consulting', metric:CAMPUS_LEADS, unit:'leads every month', service:'Performance marketing', dark:true, status:'verified' },
    { client:'Dee’s Touchh', logo:'/assets/img/client-dees-touchh.webp', logoDark:true, industry:'Business services', metric:'40', unit:'new clients onboarded every month', service:'Performance marketing', status:'verified' },
    { client:'Rankease', logo:'/assets/img/client-rankease.webp', industry:'SEO software', metric:'35', unit:'clients onboarded in the first 2 months', service:'Client acquisition', status:'verified' },
    { client:'Dee’s Language Lounge', logo:'/assets/img/client-dees-language-lounge.webp', logoDark:true, industry:'Language school', metric:'35+', unit:'students onboarded in the first 16 months', service:'Launch campaigns and systems', status:'verified' }
  ];
  /* Testimonials. Supplied by One Shot Marketing. Publish only with each person's written approval of the exact wording.
     note: disclosure shown on the card when the client has a business connection to One Shot Marketing. */
  const TESTIMONIALS = [
    { name:'Rohit Raheja', role:'Director, Campus Destination', status:'verified',
      quote:'One Shot Marketing has helped us scale our student recruitment campaigns significantly. Generating over 2,100 leads every month through performance marketing has been a major achievement for us. Pranav and his team understand our target audience, continuously improve campaigns and focus on delivering measurable results. We value their commitment to our growth.' },
    { name:'Rhea Patel', role:'Director, TNC Immigration', status:'verified',
      quote:'Working with One Shot Marketing has been a great experience for our team. Pranav understands the immigration industry and what our business needs from a marketing perspective. Varnika has been very responsive and ensures everything is coordinated properly. Their approach to organic marketing and lead generation has made a meaningful difference to our business.' },
    { name:'TJ Singh', role:'Director, TNC Immigration', status:'verified',
      quote:'What I appreciate about One Shot Marketing is their ability to understand our business beyond marketing. From digital marketing to technical solutions and business automation, Pranav and his team bring practical ideas to the table. Yash has also been helpful with our technical requirements. It’s good to have a team that can handle multiple aspects of our digital operations.' },
    { name:'Loveneet Kaur', role:'Point B Immigration', status:'verified',
      quote:'Pranav and his team understand the challenges immigration businesses face when it comes to marketing and managing enquiries. Their approach combines digital marketing, website development and automation, which is something we value. Varnika keeps communication organized, and the team is always willing to discuss new ideas and improvements.' },
    { name:'Deepa Khatri', role:'Director, Dee’s Touchh', status:'verified',
      quote:'I wanted a marketing team that understood my business and could help me bring in new customers consistently. One Shot Marketing has helped us achieve that. We are onboarding around 40 new clients every month through performance marketing. I also appreciate Pragun’s creative work and the attention the team gives to our brand.' },
    { name:'Sanchit Arora', role:'Director, Unnaggi Films, Vancouver', status:'verified',
      quote:'Being in the creative industry, I am particular about how our brand is presented. The team at One Shot Marketing understood our vision and translated it into a marketing strategy that worked for us. We onboarded eight new clients in November alone. I appreciate their willingness to listen, experiment and make improvements whenever needed.' },
    { name:'Dolly Dhaliwal and Ishata Batra', initials:'IK', role:'Directors, IK Bar', status:'verified',
      quote:'One Shot Marketing understands how important presentation and customer engagement are in the hospitality industry. Their creative approach, attention to detail and understanding of our brand have been valuable. Pranav and his team are approachable, easy to communicate with and open to feedback. We appreciate the effort they put into representing our business.' },
    { name:'Navi Dhaliwal', role:'Dream Beauty', status:'verified',
      quote:'Finding a marketing team that understands the beauty industry and your brand’s personality makes a big difference. One Shot Marketing has been helpful in bringing creative ideas and a professional approach to our digital presence. Pragun’s attention to design and the team’s communication have made the experience enjoyable.' },
    { name:'Deepa Khatri', role:'Director, Dee’s Language Lounge', status:'verified', note:'Dee’s Language Lounge was co-founded by One Shot Marketing’s director.',
      quote:'Launching a new business comes with many challenges, especially when it comes to reaching the right audience. Pranav and his team helped us establish our digital presence, set up our marketing campaigns and build a system for managing enquiries. We onboarded more than 35 students within the first 16 months. Their support throughout this journey has been valuable.' }
  ];
  const WORK = [
    { id:'tnc-ai', client:'tnc', also:[], name:'TNC Immigration', type:'automation', kind:'AI Assistant', img:IMG.tnc, alt:'TNC Immigration website on laptop, tablet and phone', desc:'Mira, an AI assistant trained on a 617-answer knowledge bank, built into the TNC website.', metric:['100 leads','in the first 15 days'], tags:['AI assistant','Lead capture'] },
    { id:'tnc-portal', client:'tnc', also:[], name:'TNC Immigration', type:'software', kind:'Client Portal', desc:'PR Application Tracker: a read-only status portal for clients and a back office for staff.', tags:['Client portal','Back office'] },
    { id:'tnc-calc', client:'tnc', also:[], name:'TNC Immigration', type:'software', kind:'Calculators', desc:'Five eligibility calculators: CRS, FSW, BC PNP, OINP and NOC Finder.', tags:['Calculators','Next.js'] },
    { id:'tnc-backup', client:'tnc', also:[], name:'TNC Immigration', type:'it', kind:'Cloud Backup', desc:'Dropbox connected to Wasabi for an off-site backup, maintained monthly.', tags:['Backup','Monthly care'] },
    { id:'dgi-social-ads', client:'dgi', also:['social'], name:'Destination Gateway Immigration', type:'marketing', kind:'Social and Ads', desc:'Instagram strategy, carousel series and compliance-aware Meta ad copy.', tags:['Social media','Meta ads'] },
    { id:'dll-lead-gen', client:'dll', also:['leadgen'], name:'Dee’s Language Lounge', type:'marketing', kind:'Lead Generation', desc:'Meta lead-generation campaigns for TEF and TCF exam prep courses.', metric:['422 inquiries','at $4.03 each'], tags:['Meta ads','Lead generation'] },
    { id:'duo-website', client:'duo', also:['branding'], name:'Duo Dental', type:'websites', kind:'Website and Forms', desc:'New website, refreshed brand and online patient intake forms.', tags:['Website','Intake forms'] },
    { id:'csd-website', client:'csd', also:['branding'], name:'City South Dental', type:'websites', kind:'Website', desc:'Website redesign, logo, blog and a digital consent form.', tags:['Website','Consent form'] },
    { id:'s2-brand-social', client:'s2', also:['websites', 'branding', 'social'], name:'S2 Mortgage Group', type:'marketing', kind:'Brand and Social', img:'/assets/img/site-s2mortgage-ca.webp', alt:'S2 Mortgage Group website on laptop, tablet and phone', desc:'Brand kit, website redesign and ongoing social content.', tags:['Branding','Social media'] },
    { id:'campus-lead-gen', client:'campus', also:['leadgen'], name:'Campus Destination', type:'marketing', kind:'Lead Generation', desc:'Paid campaigns and lead generation for a student visa consultancy.', metric:[CAMPUS_LEADS + ' leads','every month'], tags:['Paid ads','Lead generation'] },
    { id:'edu-meta', client:'edu', also:['leadgen'], name:'Education consultancy', type:'marketing', kind:'Meta Ads', desc:'Meta video ads that started conversations with prospective students. The client’s name is kept confidential at its request.', metric:['2,771 inquiries','in 62 days'], tags:['Meta ads','Video ads'] },
    { id:'icc-meta', client:'icc', also:['leadgen'], name:'ICC Immigration', type:'marketing', kind:'Meta Ads', desc:'Message-first Meta campaigns that start conversations for a Canadian immigration consultancy.', metric:['1,716 inquiries','at $4.11 each'], tags:['Meta ads','Lead generation'] },
    { id:'dt-meta', client:'dt', also:['leadgen','social'], name:'Dee’s Touchh', type:'marketing', kind:'Meta Ads', desc:'Meta video and graphic ads that start booking conversations for a permanent makeup studio.', metric:['824 inquiries','in 30 days'], tags:['Meta ads','Video ads'] },
    { id:'pbi-meta', client:'pbi', also:['leadgen'], name:'Point B Immigration', type:'marketing', kind:'Meta Ads', desc:'Service-specific Meta ads with a free 15-minute call for an immigration consultancy in Mississauga.', metric:['258 inquiries','at $5.88 each'], tags:['Meta ads','Lead generation'] }
  ];
  const TYPES = { all:'All Work', automation:'Automation', software:'Software', it:'IT Services', marketing:'Marketing', websites:'Websites' };
  let PREVIEW = false;

  /* ---------- Render ---------- */
  const $ = id => document.getElementById(id);
  if ($('baBefore')) $('baBefore').innerHTML = BEFORE.map(t => `<li>${X}<span>${esc(t)}</span></li>`).join('');
  if ($('baAfter')) $('baAfter').innerHTML = AFTER.map(t => `<li>${V}<span>${esc(t)}</span></li>`).join('');
  const stepsHTML = STEPS.map(([h,p,y]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p><p class="you">${esc(y)}</p></li>`).join('');
  if ($('homeSteps')) $('homeSteps').innerHTML = stepsHTML;
  if ($('howSteps')) $('howSteps').innerHTML = stepsHTML;
  const list = (items, cls) => `<ul${cls ? ` class="${cls}"` : ''}>${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
  const rows = (items, second, key, cls) => items.map(r => `<article class="svc-row"><div><h2 style="font-size:26px;font-weight:700">${esc(r.h)}</h2><p class="lead">${esc(r.lead)}</p></div><div class="cols"><div><h3 class="sub">What you get</h3>${list(r.get)}</div><div class="${cls}"><h3 class="sub">${second}</h3>${list(r[key])}</div></div></article>`).join('');
  if ($('autoRows')) $('autoRows').innerHTML = rows(AUTO, 'What it replaces', 'replaces', 'replaces');
  if ($('softRows')) $('softRows').innerHTML = rows(SOFT, 'What it replaces', 'replaces', 'replaces');
  if ($('mktRows')) $('mktRows').innerHTML = rows(MKT, 'What we measure', 'measure', 'measures');
  if ($('itCards')) $('itCards').innerHTML = IT.map(([h,p,l]) => `<article class="card"><h2 style="font-size:21px">${esc(h)}</h2><span class="rule"></span><p>${esc(p)}</p>${list(l)}</article>`).join('');
  const svcItems = items => items.map(([h,p]) => `<li><b>${esc(h)}</b><span>${esc(p)}</span></li>`).join('');
  if ($('svcMarketing')) $('svcMarketing').innerHTML = svcItems(SVC_MKT);
  if ($('svcAutomation')) $('svcAutomation').innerHTML = svcItems(SVC_AUTO);
  if ($('growthSystem')) $('growthSystem').innerHTML = SYSTEM.map(([h,kind,p,tools], i) => `<li class="sys-step reveal ${kind==='Automation'?'is-auto':'is-mkt'}"><span class="sys-num" aria-hidden="true">${i+1}</span><span class="sys-kind">${esc(kind)}</span><h3>${esc(h)}</h3><p>${esc(p)}</p><ul class="tags">${tools.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></li>`).join('');
  const mono = s => s.replace(/[^A-Za-z0-9 ]/g,' ').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();

  const show = item => PREVIEW || item.status === 'verified';
  const resLogo = r => r.logo
    ? `<span class="rcard-logo${r.logoDark ? ' is-dark' : ''}"><img src="${r.logo}" alt="${esc(r.client)} logo" decoding="async"></span>`
    : `<span class="rcard-logo is-text" aria-hidden="true">${esc(r.client)}</span>`;
  function renderResults() {
    if ($('resultsGrid')) $('resultsGrid').innerHTML = RESULTS.filter(show).map(r => r.status === 'verified' ? `
      <article class="rcard${r.feature ? ' rcard-feature' : ''}${r.dark ? ' rcard-dark' : ''} reveal">
        <div class="rcard-top">${resLogo(r)}<span class="kind">${esc(r.industry)}</span></div>
        <p class="rcard-num"><b>${esc(r.metric)}</b><span>${esc(r.unit)}</span></p>
        <div class="rcard-foot"><h3>${esc(r.client)}</h3><span class="rcard-svc">${esc(r.service)}</span></div>
      </article>` : `
      <article class="rcard pending-card">
        <div class="rcard-top">${resLogo(r)}<span class="kind">${esc(r.industry)}</span></div>
        <p class="pending-flag">Preview only. Hidden at launch until numbers are confirmed.</p>
        <div class="rcard-foot"><h3>${esc(r.client)}</h3><span class="rcard-svc">${esc(r.service)}</span></div>
      </article>`).join('');
  }
  const initials = q => q.initials || q.name.split(/\s+/).filter(w => /^[A-Z]/.test(w)).slice(0, 2).map(w => w[0]).join('');
  const QMARK = '<svg class="tq-mark" viewBox="0 0 32 24" aria-hidden="true"><path d="M0 24V14C0 6 4.5 1.3 12.6 0l1.3 3.4C9.2 4.8 7 7.6 6.8 11H13v13zm18 0V14C18 6 22.5 1.3 30.6 0l1.3 3.4C27.2 4.8 25 7.6 24.8 11H31v13z" fill="currentColor"/></svg>';
  function renderTestimonials() {
    const items = TESTIMONIALS.filter(show);
    if ($('testimonials-grid')) $('testimonials-grid').innerHTML = items.map((q, i) => q.status === 'verified' ? `
      <li class="tq" aria-roledescription="slide" aria-label="${i + 1} of ${items.length}"><figure>
        ${QMARK}
        <blockquote><p>${esc(q.quote)}</p></blockquote>
        ${q.note ? `<p class="tq-note">${esc(q.note)}</p>` : ''}
        <figcaption><span class="tq-av" aria-hidden="true">${esc(initials(q))}</span><span class="tq-who"><b>${esc(q.name)}</b><span>${esc(q.role)}</span></span></figcaption>
      </figure></li>` : `
      <li class="tq pending-card"><figure>
        <p class="pending-flag">Preview only. Quote requested from this client.</p>
        <blockquote><p>The client’s own words go here once they approve them.</p></blockquote>
        <figcaption><span class="tq-who"><b>${esc(q.name)}</b><span>${esc(q.role)}</span></span></figcaption>
      </figure></li>`).join('');
    syncTq();
  }
  /* Carousel: native scroll-snap, arrow buttons, no auto-rotation. */
  const tqTrack = $('testimonials-grid'), tqPrev = $('tqPrev'), tqNext = $('tqNext');
  function syncTq() {
    if (!tqTrack || !tqPrev) return;
    const max = tqTrack.scrollWidth - tqTrack.clientWidth - 2;
    tqPrev.disabled = tqTrack.scrollLeft <= 2;
    tqNext.disabled = tqTrack.scrollLeft >= max;
  }
  if (tqTrack && tqPrev) {
    const step = dir => {
      const card = tqTrack.querySelector('.tq');
      const gap = parseFloat(getComputedStyle(tqTrack).columnGap) || 0;
      const w = card ? card.getBoundingClientRect().width + gap : tqTrack.clientWidth;
      const per = Math.max(1, Math.floor((tqTrack.clientWidth + gap) / w));
      tqTrack.scrollBy({ left: dir * w * per, behavior: reduce.matches ? 'auto' : 'smooth' });
    };
    tqPrev.addEventListener('click', () => step(-1));
    tqNext.addEventListener('click', () => step(1));
    tqTrack.addEventListener('scroll', () => requestAnimationFrame(syncTq), { passive: true });
    addEventListener('resize', syncTq);
    /* The page starts hidden until routed, so re-check once the track has a real size. */
    if ('ResizeObserver' in window) new ResizeObserver(syncTq).observe(tqTrack);
  }

  const workCard = (w, hTag) => `
      <article class="work-card">
        <div class="thumb${w.img ? '' : ' thumb-type t-' + w.type}">${w.img ? `<img src="${w.img}" alt="${esc(w.alt)}" width="794" height="429">` : (PREVIEW
          ? `<div class="ph">Screenshot to be added</div>`
          : `<span class="tt-kind">${esc(w.kind)}</span><span class="tt-tags">${w.tags.map(esc).join(' · ')}</span>`)}</div>
        <div class="body"><span class="kind">${esc(w.kind)}</span><${hTag} class="wc-title">${esc(w.name)}</${hTag}>${w.note ? `<p class="result-note">${esc(w.note)}</p>` : ''}<p>${esc(w.desc)}</p>
        ${w.metric ? `<p class="metric"><b>${esc(w.metric[0])}</b>${esc(w.metric[1])}</p>` : ''}
        <ul class="tags">${w.tags.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>
      </article>`;
  function makeGallery(filtersEl, gridEl, hTag, limit) {
    let f = 'all';
    const render = () => {
      filtersEl.innerHTML = Object.entries(TYPES).map(([k,v]) => `<button type="button" class="chip" data-f="${k}" aria-pressed="${k===f}">${esc(v)}</button>`).join('');
      let items = WORK.filter(w => f==='all' || w.type===f);
      if (limit && f === 'all') items = items.filter(w => w.img || w.metric).concat(items.filter(w => !w.img && !w.metric)).slice(0, limit);
      gridEl.innerHTML = items.map(w => workCard(w, hTag)).join('');
    };
    filtersEl.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; f = b.dataset.f; render(); filtersEl.querySelector(`[data-f="${f}"]`).focus(); });
    render();
  }
  if ($('filters')) makeGallery($('filters'), $('workGrid'), 'h2', 0);
  /* ================= Site-wide: lead endpoint, analytics consent, business details ================= */

  /* Every form (quote bars, homepage quote form, Free Growth Audit form) sends its lead to Eazotel's contact system,
     the same way the previous site did: POST JSON { domain, name, email, phone, message } to gian-new, success when success is true.
     If Eazotel answers anything else, the visitor sees an error with the phone number, never a false "sent".
     If the endpoint is ever emptied, forms fall back to opening a pre-filled email draft and say so. */
  const FORM_ENDPOINT = 'https://gn.eazotel.com/api/v1/public/leads';
  const LEAD_DOMAIN = 'oneshotmarketing';
  /* Email alert: once Eazotel confirms a lead, a copy goes to the Google Apps Script that emails info@ (lead-alert.gs).
     Empty means off. Paste the script's Web app URL (ends in /exec) here. */
  const LEAD_ALERT_URL = '';

  /* Analytics: Google Tag Manager loads only after the visitor accepts cookies (PIPEDA and Quebec Law 25 friendly).
     GA4 (G-96F5G7J5CW) is configured inside this container. Leads push a 'generate_lead' event to the dataLayer. */
  const GTM_ID = 'GTM-T428S42K';

  /* Business hours: leave empty until confirmed. When filled, they show in the footer and the Contact page. */
  const BUSINESS_HOURS = '';

  window.dataLayer = window.dataLayer || [];
  const track = (event, params) => { try { window.dataLayer.push(Object.assign({ event }, params || {})); } catch (e) {} };

  const LEAD_COPY = {
    quote: { sent: 'Thank you. Your request is in. We reply within one business day. Need us sooner? Call (438) 855-4446.',
             email: 'Your email app opened with your request filled in. Press send to finish, or call us at (438) 855-4446.' },
    audit: { sent: 'Thank you. Your free growth audit request is in. We will email your first findings within two business days.',
             email: 'Your email app opened with your audit request filled in. Press send to finish, or call us at (438) 855-4446.' }
  };

  /* Phone in the format the previous site sent: "+1 4165551234". */
  function leadPhone(p) {
    const s = String(p || '').trim();
    if (!s) return '';
    const m = s.match(/^\+(\d{1,4})[\s-]*(.*)$/);
    if (m) return '+' + m[1] + ' ' + m[2].replace(/\D/g, '');
    const d = s.replace(/\D/g, '');
    return d.length === 11 && d[0] === '1' ? '+1 ' + d.slice(1) : '+1 ' + d;
  }

  /* Description text Eazotel stores with the lead. Quote bars use the previous site's exact wording. */
  const LEAD_TITLE = { 'home-quote': 'Homepage quote request', 'contact-audit': 'Free Growth Audit request', 'landing-page': 'Landing page: Free Growth Audit request' };
  const LEAD_LABEL = [['business', 'Business'], ['goal', 'Needs'], ['teamSize', 'Team size'], ['areas', 'Time lost on'], ['industry', 'Industry Name'], ['message', 'Message'], ['service', 'Service'], ['siteUrl', 'Website'], ['utm', 'Source'], ['place', 'Page']];
  function leadDescription(formName, d) {
    const val = k => String(Array.isArray(d[k]) ? d[k].join(', ') : (d[k] || '')).trim();
    if (formName.indexOf('quote-bar-') === 0) return 'Industry Name: ' + val('industry') + ', Message: ' + val('message') + (val('place') ? ', Page: ' + val('place') : '');
    const parts = [LEAD_TITLE[formName] || 'Website enquiry'];
    LEAD_LABEL.forEach(([k, label]) => { if (val(k)) parts.push(label + ': ' + val(k)); });
    return parts.join(', ');
  }

  /* Returns 'sent', 'email' or 'error'. Never reports success unless the endpoint answered success true. */
  async function sendLead(formName, data, lines) {
    if (!FORM_ENDPOINT) {
      location.href = 'mailto:info@oneshotmarketing.ca?subject=' + encodeURIComponent('Free Growth Audit request: ' + (data.business || data.name)) + '&body=' + encodeURIComponent(lines.join('\n'));
      track('lead_email_draft', { form_name: formName });
      return 'email';
    }
    const payload = { domain: LEAD_DOMAIN, name: String(data.name || '').trim(), email: String(data.email || '').trim(), phone: leadPhone(data.phone), message: leadDescription(formName, data) };
    try {
      const res = await fetch(FORM_ENDPOINT, { method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify(payload) });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.success) {
        console.warn('Lead not delivered:', res.status, (out.error && out.error.message) || out.message || '');
        throw new Error(res.status);
      }
      track('generate_lead', { form_name: formName });
      if (LEAD_ALERT_URL) {
        /* Fire and forget. text/plain needs no CORS preflight. A failed alert never affects the visitor. */
        const alert = JSON.stringify({ t: 'osm-lead-v1', form: formName, page: location.origin + location.pathname, Name: payload.name, email: payload.email, Contact: payload.phone, Description: payload.message });
        try { if (!(navigator.sendBeacon && navigator.sendBeacon(LEAD_ALERT_URL, new Blob([alert], { type: 'text/plain' })))) fetch(LEAD_ALERT_URL, { method: 'POST', mode: 'no-cors', body: alert, keepalive: true }).catch(() => {}); } catch (e) {}
      }
      return 'sent';
    } catch (err) {
      track('lead_error', { form_name: formName });
      return 'error';
    }
  }

  /* ---------- Chatbot: Eazbot, the same chat the previous site ran (Eazotel). ----------
     Its launcher sits bottom right and covers everything, so it loads only once the cookie banner is answered
     (either choice), and hides while the banner is reopened. The widget sets no cookies. */
  const EAZBOT_CONFIG = { ndid: 'bd1e4e81-ef82-4a31-99df-5bbf65ecd9da', hid: '85272375' };
  const EAZBOT_SRC = 'https://cb-script.dyq28lyxrazm2.amplifyapp.com/widget/lead-chatbot.js';
  let botLoaded = false;
  function loadChatbot() {
    if (botLoaded || !EAZBOT_SRC) return;
    botLoaded = true;
    window.eazbotConfig = Object.assign({}, EAZBOT_CONFIG);
    const s = document.createElement('script');
    s.async = true; s.src = EAZBOT_SRC; s.id = 'eazbotScript';
    document.body.appendChild(s);
  }
  function chatbotWhenReady() {
    const go = () => setTimeout(loadChatbot, 800);
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
  }

  /* ---------- Cookie consent (nothing loads before a choice) ---------- */
  const CONSENT_KEY = 'osm-consent';
  const getConsent = () => { try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; } };
  const setConsent = v => { try { localStorage.setItem(CONSENT_KEY, v); } catch (e) {} };
  let gtmLoaded = false;
  function loadGtm() {
    if (gtmLoaded || !GTM_ID) return;
    gtmLoaded = true;
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(GTM_ID); s.id = 'gtmScript';
    document.head.appendChild(s);
  }
  const banner = $('consent');
  function showBanner(show) { if (!banner) return; banner.hidden = !show; document.body.classList.toggle('has-consent', show); }
  function choose(v) { setConsent(v); showBanner(false); if (v === 'accepted') loadGtm(); chatbotWhenReady(); }
  if (banner) {
    $('consentAccept').addEventListener('click', () => choose('accepted'));
    $('consentDecline').addEventListener('click', () => choose('declined'));
    document.querySelectorAll('[data-cookie-settings]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); showBanner(true); $('consentAccept').focus(); }));
    const c = getConsent();
    if (c === 'accepted') loadGtm(); else if (!c) showBanner(true);
    if (c) chatbotWhenReady();
  } else chatbotWhenReady();

  /* ---------- Business hours ---------- */
  document.querySelectorAll('[data-hours]').forEach(el => { if (BUSINESS_HOURS) { el.textContent = BUSINESS_HOURS; el.hidden = false; } });

  /* ================= Quote bars (bottom of every hero, and once before the footer) =================
     Same fields and checks as the live site's "Get a FREE quote!" form. Leads go to info@oneshotmarketing.ca
     through sendLead (site.js). Success is shown only when the endpoint confirms it. */
  (function quoteBars() {
    const forms = [...document.querySelectorAll('form[data-qb]')];
    if (!forms.length) return;
    document.documentElement.classList.add('qb-js');
    const LEN = {"in": [10, 10], "gb": [9, 10], "au": [9, 9], "ae": [8, 9], "ph": [8, 10], "pk": [9, 10], "ng": [8, 10], "bd": [8, 10], "lk": [9, 9], "np": [8, 10], "sa": [9, 9], "qa": [8, 8], "sg": [8, 8], "nz": [8, 10], "za": [9, 9], "ie": [7, 9], "mx": [10, 10], "br": [10, 11], "de": [6, 11], "fr": [9, 9], "it": [6, 11], "es": [9, 9], "nl": [9, 9], "cn": [10, 11], "jp": [9, 10], "vn": [9, 10], "ke": [9, 9], "ir": [10, 10]};
    const NO_TRUNK = ['it', 'va', 'sm', 'ci', 'ga', 'cg'];
    const lenFor = o => o.value === '1' ? [10, 10] : (LEN[o.dataset.iso] || [6, 15 - o.value.length]);
    const digitsOf = (o, raw) => {
      const d = raw.replace(/\D/g, ''), [a, b] = lenFor(o), fits = x => x.length >= a && x.length <= b;
      if (fits(d)) return d;
      if (d.startsWith(o.value) && fits(d.slice(o.value.length))) return d.slice(o.value.length);
      if (d.startsWith('0') && !NO_TRUNK.includes(o.dataset.iso)) { const t = d.replace(/^0+/, ''); if (fits(t)) return t; }
      return d;
    };
    const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i;
    const RULES = {
      name: v => { v = v.trim(); return !v ? 'Please enter your name.' : v.length < 2 ? 'Please enter your full name.' : /[A-Za-zÀ-￿]/.test(v) ? '' : 'Please enter a valid name.'; },
      phone: (v, f) => {
        if (!v.trim()) return 'Please enter your phone number.';
        if (/[a-z]/i.test(v)) return 'Use digits only for the phone number.';
        const o = f.elements.namedItem('cc').selectedOptions[0], [a, b] = lenFor(o), n = digitsOf(o, v).length;
        return n >= a && n <= b ? '' : `Please enter a ${a === b ? a : a + ' to ' + b}-digit phone number.`;
      },
      email: v => { v = v.trim(); return !v ? 'Please enter your email address.' : EMAIL.test(v) ? '' : 'Please enter a valid email address (e.g. name@company.com).'; },
      industry: v => v ? '' : 'Please select your industry.'
    };
    const ORDER = ['name', 'phone', 'email', 'industry'];
    forms.forEach(f => {
      const el = n => f.elements.namedItem(n);
      const err = f.querySelector('.qb-err'), ok = f.querySelector('.qb-ok'), btn = f.querySelector('.qb-go');
      const ccV = f.querySelector('.qb-cc-v'), cc = el('cc');
      let busy = false, last = 0;
      const open = () => f.classList.add('is-open');
      const filled = () => ORDER.concat('message').some(n => el(n).value);
      const openIf = e => { if (!e.target.closest('.qb-ok')) open(); };
      f.addEventListener('focusin', openIf);
      f.addEventListener('click', openIf);
      document.addEventListener('click', e => { if (!f.contains(e.target) && !filled() && !busy) f.classList.remove('is-open'); });
      const check = input => {
        const msg = RULES[input.name](input.value, f);
        input.setAttribute('aria-invalid', msg ? 'true' : 'false');
        if (msg) input.setAttribute('aria-describedby', err.id); else input.removeAttribute('aria-describedby');
        input.closest('.qb-f').classList.toggle('is-bad', !!msg);
        return msg;
      };
      ORDER.forEach(n => {
        const input = el(n);
        input.addEventListener('blur', () => { if (input.value) check(input); });
        input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true' && !check(input) && !ORDER.some(k => el(k).getAttribute('aria-invalid') === 'true')) err.textContent = ''; });
      });
      const setCc = () => { const o = cc.selectedOptions[0]; ccV.querySelector('.qb-flag').textContent = o.dataset.flag; ccV.childNodes[1].nodeValue = '+' + o.value; };
      cc.addEventListener('change', () => { setCc(); if (el('phone').value) check(el('phone')); });
      f.addEventListener('submit', async e => {
        e.preventDefault();
        open();
        if (busy || Date.now() - last < 2000) return;
        const bad = ORDER.map(n => [el(n), check(el(n))]).filter(x => x[1]);
        if (bad.length) { err.textContent = bad[0][1]; bad[0][0].focus(); return; }
        err.textContent = '';
        if (el('_honey').value) return;
        busy = true; last = Date.now(); btn.disabled = true; btn.textContent = 'Sending...'; ok.hidden = true;
        const o = cc.selectedOptions[0], name = el('name').value.trim();
        const data = { name, email: el('email').value.trim(), phone: '+' + o.value + ' ' + digitsOf(o, el('phone').value),
          industry: el('industry').value, message: el('message').value.trim() };
        if (f.elements.place && f.elements.place.value) data.place = f.elements.place.value;
        const lines = ['Name: ' + data.name, 'Phone: ' + data.phone, 'Email: ' + data.email, 'Industry: ' + data.industry, 'Message: ' + data.message];
        const res = await sendLead('quote-bar-' + f.dataset.qb, data, lines);
        busy = false; btn.disabled = false; btn.textContent = 'Get a FREE quote!';
        if (res === 'error') { err.textContent = 'We could not send your request. Please try again, or call us at (438) 855-4446.'; return; }
        ok.textContent = res === 'sent'
          ? `Thank you, ${name.split(/\s+/)[0]}. Your request is in. We reply within one business day.`
          : 'Your email app opened with your request filled in. Press send to finish, or call us at (438) 855-4446.';
        ok.hidden = false;
        f.reset(); setCc(); f.classList.remove('is-open');
        ORDER.forEach(n => { el(n).removeAttribute('aria-invalid'); el(n).closest('.qb-f').classList.remove('is-bad'); });
        ok.focus();
      });
    });
  })();
  /* ================= Landing page (/get-started). Markup from lp.py. =================
     ?service= picks the version (an inline script in the page does this before first paint).
     ?preview=1 shows the dashed placeholders that are waiting for real details.
     The ad source (utm_* and click ids) is kept for the visit and sent with the lead. */
  (function landingPage() {
    const root = document.querySelector('[data-lp]');
    if (!root) return;
    const params = new URLSearchParams(location.search);
    const version = root.dataset.variant || 'general';
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (params.has('preview')) root.querySelectorAll('.lp-ph').forEach(e => { e.hidden = false; });

    /* Ad source, kept for this visit so a lead sent after a reload still carries it */
    const src = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']
      .filter(k => params.get(k)).map(k => k.slice(4) + '=' + params.get(k).slice(0, 80));
    if (params.get('gclid')) src.push('google-click');
    if (params.get('fbclid')) src.push('meta-click');
    let source = src.join('; ');
    try { if (source) sessionStorage.setItem('osm-lp-src', source); else source = sessionStorage.getItem('osm-lp-src') || ''; } catch (e) {}

    const forms = [...root.querySelectorAll('form[data-lp-form]')];
    const pick = k => forms.forEach(f => { if (k && f.elements.service.querySelector(`option[value="${k}"]`)) f.elements.service.value = k; });
    if (version !== 'general') {
      pick(version);
      const card = root.querySelector(`[data-lp-card="${version}"]`);
      if (card) { card.classList.add('is-match'); card.parentElement.prepend(card); }
    }
    forms.forEach(f => { f.elements.utm.value = [source, 'version=' + version].filter(Boolean).join('; ').slice(0, 400); });
    track('lp_view', { version });

    /* A service card or call to action: preselect it and bring the top form into view */
    document.addEventListener('click', e => {
      const a = e.target.closest('[data-lp-pick]');
      if (!a) return;
      e.preventDefault();
      const k = a.dataset.lpPick;
      if (k) pick(k);
      const f = forms.find(x => !x.hidden) || forms[0];
      (f.closest('.lp-form-card') || f).scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
      const first = [...f.querySelectorAll('input:not([type=hidden]):not([tabindex="-1"]),select')].find(x => !x.value);
      if (first) setTimeout(() => first.focus({ preventScroll: true }), still ? 0 : 500);
      track('lp_pick', { service: k || 'any', version });
    });

    const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i;
    const RULES = {
      name: v => { v = v.trim(); return !v ? 'Please enter your name.' : v.length < 2 ? 'Please enter your full name.' : /[<>{}]/.test(v) ? 'Remove the < > { } characters.' : /\p{L}/u.test(v) ? '' : 'Please enter a valid name.'; },
      phone: v => {
        const t = v.trim(), d = t.replace(/\D/g, '');
        if (!t) return 'Please enter your phone number.';
        if (/[a-z]/i.test(t) || !/^[0-9+().\-\s]+$/.test(t)) return 'Use digits only for the phone number.';
        if (t[0] === '+') return d.length >= 8 && d.length <= 15 ? '' : 'Please enter a full phone number with country code.';
        return d.length === 10 || (d.length === 11 && d[0] === '1') ? '' : 'Please enter a 10-digit phone number.';
      },
      email: v => { v = v.trim(); return !v ? 'Please enter your email address.' : EMAIL.test(v) ? '' : 'Please enter a valid email address, like name@company.ca.'; },
      service: v => v ? '' : 'Please choose a service.',
      business: v => /[<>{}]/.test(v) ? 'Remove the < > { } characters.' : '',
      siteUrl: v => !v.trim() || /^(https?:\/\/)?[^\s<>{}]+\.[a-z]{2,}(\/\S*)?$/i.test(v.trim()) ? '' : 'Enter a web address, like yourbusiness.ca.'
    };
    const NAMES = Object.keys(RULES);
    let sent = false;

    forms.forEach(f => {
      const fields = NAMES.map(n => f.elements.namedItem(n));
      const check = el => {
        const m = RULES[el.name](el.value);
        el.setAttribute('aria-invalid', m ? 'true' : 'false');
        const e = document.getElementById(el.getAttribute('aria-describedby'));
        if (e) e.textContent = m;
        return !m;
      };
      fields.forEach(el => {
        el.addEventListener('blur', () => { if (el.value) check(el); });
        el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') check(el); });
        el.addEventListener('change', () => { if (el.tagName === 'SELECT') check(el); });
      });
      let started = false;
      f.addEventListener('focusin', () => { if (!started) { started = true; track('lp_form_start', { version }); } });
      f.addEventListener('submit', async e => {
        e.preventDefault();
        const btn = f.querySelector('.lp-go'), err = f.querySelector('.lp-err');
        if (btn.disabled || sent) return;
        const bad = fields.filter(el => !check(el));
        if (bad.length) { bad[0].focus(); track('lp_form_invalid', { field: bad[0].name, version }); return; }
        if (f.elements._honey.value) return;
        const label = btn.textContent;
        btn.disabled = true; btn.textContent = 'Sending...'; err.textContent = '';
        const data = Object.fromEntries(new FormData(f));
        delete data._honey;
        const opt = f.elements.service.selectedOptions[0];
        data.service = opt ? opt.textContent : data.service;
        const lines = ['Name: ' + data.name, 'Email: ' + data.email, 'Phone: ' + data.phone, 'Service: ' + data.service,
          'Business: ' + (data.business || ''), 'Website: ' + (data.siteUrl || ''), 'Source: ' + (data.utm || '')];
        const res = await sendLead('landing-page', data, lines);
        if (res === 'error') {
          btn.disabled = false; btn.textContent = label;
          err.textContent = 'We could not send your request. Please try again, or call (438) 855-4446.';
          return;
        }
        sent = true;
        track('lp_lead', { service: f.elements.service.value, version });
        /* One request per visit: every form on the page shows the confirmation */
        forms.forEach(x => {
          x.hidden = true;
          const ok = document.getElementById(x.id + '-ok');
          ok.querySelector('p').textContent = res === 'sent'
            ? 'Thank you. We reply within one business day to book your 30-minute audit call. Need us sooner? Call (438) 855-4446.'
            : LEAD_COPY.audit[res];
          ok.hidden = false;
        });
        document.getElementById(f.id + '-ok').focus();
      });
    });

    /* Mobile: a call and audit bar once the top form has scrolled away, hidden while a form is on screen */
    const sticky = document.getElementById('lpSticky');
    if (sticky && 'IntersectionObserver' in window) {
      const seen = new Map();
      const sync = () => sticky.classList.toggle('on', scrollY > 300 && ![...seen.values()].some(Boolean) && !sent);
      const io = new IntersectionObserver(es => { es.forEach(x => seen.set(x.target, x.isIntersecting)); sync(); }, { threshold: 0.15 });
      root.querySelectorAll('.lp-form-card').forEach(c => io.observe(c));
      addEventListener('scroll', sync, { passive: true });
    }

    /* Client videos: Instagram's player reports its height, the arrows move one video at a time */
    const vids = document.getElementById('lpVids');
    if (vids) {
      addEventListener('message', e => {
        let host = '';
        try { host = new URL(e.origin).hostname; } catch (x) { return; }
        if (host !== 'www.instagram.com' && host !== 'instagram.com') return;
        let msg;
        try { msg = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (x) { return; }
        const h = msg && msg.type === 'MEASURE' && msg.details && Number(msg.details.height);
        if (!h || h < 200 || h > 2000) return;
        const frame = [...vids.querySelectorAll('iframe')].find(f => f.contentWindow === e.source);
        if (frame) frame.height = String(Math.round(h));
      });
      const btns = [...document.querySelectorAll('.lp-vids-btn')];
      const step = () => { const li = vids.querySelector('.lp-vid'); return li ? li.getBoundingClientRect().width + 18 : 340; };
      const sync = () => {
        btns[0].disabled = vids.scrollLeft <= 2;
        btns[1].disabled = vids.scrollLeft + vids.clientWidth >= vids.scrollWidth - 2;
      };
      btns.forEach(b => b.addEventListener('click', () => vids.scrollBy({ left: step() * Number(b.dataset.dir) })));
      vids.addEventListener('scroll', sync, { passive: true });
      addEventListener('resize', sync);
      sync();
    }
  })();
  /* ---------- v5 homepage ---------- */
  /* Technologies: tabbed stack. Every logo is a local data URI (simple-icons CC0, devicon MIT), so no third-party requests. */
  const TECH_LOGO = {"Meta Ads Manager":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzA4NjZGRiIgZD0iTTYuOTE1IDQuMDNjLTEuOTY4IDAtMy42ODMgMS4yOC00Ljg3MSAzLjExM0MuNzA0IDkuMjA4IDAgMTEuODgzIDAgMTQuNDQ5YzAgLjcwNi4wNyAxLjM2OS4yMSAxLjk3M2E2LjYyNCA2LjYyNCAwIDAgMCAuMjY1Ljg2IDUuMjk3IDUuMjk3IDAgMCAwIC4zNzEuNzYxYy42OTYgMS4xNTkgMS44MTggMS45MjcgMy41OTMgMS45MjcgMS40OTcgMCAyLjYzMy0uNjcxIDMuOTY1LTIuNDQ0Ljc2LTEuMDEyIDEuMTQ0LTEuNjI2IDIuNjYzLTQuMzJsLjc1Ni0xLjMzOS4xODYtLjMyNWMuMDYxLjEuMTIxLjE5Ni4xODMuM2wyLjE1MiAzLjU5NWMuNzI0IDEuMjEgMS42NjUgMi41NTYgMi40NyAzLjMxNCAxLjA0Ni45ODcgMS45OTIgMS4yMiAzLjA2IDEuMjIgMS4wNzUgMCAxLjg3Ni0uMzU1IDIuNDU1LS44NDNhMy43NDMgMy43NDMgMCAwIDAgLjgxLS45NzNjLjU0Mi0uOTM5Ljg2MS0yLjEyNy44NjEtMy43NDUgMC0yLjcyLS42ODEtNS4zNTctMi4wODQtNy40NS0xLjI4Mi0xLjkxMi0yLjk1Ny0yLjkzLTQuNzE2LTIuOTMtMS4wNDcgMC0yLjA4OC40NjctMy4wNTMgMS4zMDgtLjY1Mi41Ny0xLjI1NyAxLjI5LTEuODIgMi4wNS0uNjktLjg3NS0xLjMzNS0xLjU0Ny0xLjk1OC0yLjA1Ni0xLjE4Mi0uOTY2LTIuMzE1LTEuMzAzLTMuNDU0LTEuMzAzem0xMC4xNiAyLjA1M2MxLjE0NyAwIDIuMTg4Ljc1OCAyLjk5MiAxLjk5OSAxLjEzMiAxLjc0OCAxLjY0NyA0LjE5NSAxLjY0NyA2LjQgMCAxLjU0OC0uMzY4IDIuOS0xLjgzOSAyLjktLjU4IDAtMS4wMjctLjIzLTEuNjY0LTEuMDA0LS40OTYtLjYwMS0xLjM0My0xLjg3OC0yLjgzMi00LjM1OGwtLjYxNy0xLjAyOGE0NC45MDggNDQuOTA4IDAgMCAwLTEuMjU1LTEuOThjLjA3LS4xMDkuMTQxLS4yMjQuMjExLS4zMjcgMS4xMi0xLjY2NyAyLjExOC0yLjYwMiAzLjM1OC0yLjYwMnptLTEwLjIwMS41NTNjMS4yNjUgMCAyLjA1OC43OTEgMi42NzUgMS40NDYuMzA3LjMyNy43MzcuODcxIDEuMjM0IDEuNTc5bC0xLjAyIDEuNTY2Yy0uNzU3IDEuMTYzLTEuODgyIDMuMDE3LTIuODM3IDQuMzM4LTEuMTkxIDEuNjQ5LTEuODEgMS44MTctMi40ODYgMS44MTctLjUyNCAwLTEuMDM4LS4yMzctMS4zODMtLjc5NC0uMjYzLS40MjYtLjQ2NC0xLjEzLS40NjQtMi4wNDYgMC0yLjIyMS42My00LjUzNSAxLjY2LTYuMDg4LjQ1NC0uNjg3Ljk2NC0xLjIyNiAxLjUzMy0xLjUzM2EyLjI2NCAyLjI2NCAwIDAgMSAxLjA4OC0uMjg1eiIvPjwvc3ZnPg==","Google Ads":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzQyODVGNCIgZD0iTTMuOTk5OCAyMi45MjkxQzEuNzkwOCAyMi45MjkxIDAgMjEuMTM4MyAwIDE4LjkyOTNzMS43OTA4LTMuOTk5OCAzLjk5OTgtMy45OTk4IDMuOTk5OCAxLjc5MDggMy45OTk4IDMuOTk5OC0xLjc5MDggMy45OTk4LTMuOTk5OCAzLjk5OTh6bTE5LjQ2NDMtNi4wMDA0TDE1LjQ2MzIgMy4wNzJDMTQuMzU4NiAxLjE1ODcgMTEuOTEyMS41MDI4IDkuOTk4OCAxLjYwNzRTNy40Mjk1IDUuMTU4NSA4LjUzNDEgNy4wNzE4bDguMDAwOSAxMy44NTY3YzEuMTA0NiAxLjkxMzMgMy41NTExIDIuNTY3OSA1LjQ2NDQgMS40NjQ2IDEuOTEzNC0xLjEwNDYgMi41NjgtMy41NTExIDEuNDY0Ny01LjQ2NDR6TTcuNTEzNyA0Ljg0MzhMMS41NjQ1IDE1LjE0ODRBNC41IDQuNSAwIDAgMSA0IDE0LjQyOTdjMi41NTk3LS4wMDc1IDQuNjI0OCAyLjE1ODUgNC40OTQxIDQuNzE0OGwzLjIxNjgtNS41NzIzLTMuNjA5NC02LjI1Yy0uNDQ5OS0uNzc5My0uNjMyMi0xLjYzOTQtLjU4NzgtMi40Nzg0eiIvPjwvc3ZnPg==","Google Analytics 4":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iI0UzNzQwMCIgZD0iTTIyLjg0IDIuOTk4MnYxNy45OTg3Yy4wMDg2IDEuNjQ3My0xLjMxOTcgMi45ODk3LTIuOTY3IDIuOTk4NGEyLjk4MDggMi45ODA4IDAgMDEtLjM2NzctLjAyMDhjLTEuNTI4LS4yMjYtMi42NDc3LTEuNTU1OC0yLjYxMDUtMy4xVjMuMTIwNGMtLjAzNjktMS41NDU4IDEuMDg1Ni0yLjg3NjIgMi42MTU3LTMuMSAxLjYzNjEtLjE5MTUgMy4xMTc4Ljk3OTYgMy4zMDkzIDIuNjE1OC4wMTQuMTIwMS4wMjA4LjI0MS4wMjAyLjM2MTl6TTQuMTMyNiAxOC4wNTQ4Yy0xLjY0MTcgMC0yLjk3MjYgMS4zMzEtMi45NzI2IDIuOTcyNkMxLjE2IDIyLjY2OTEgMi40OTA5IDI0IDQuMTMyNiAyNHMyLjk3MjYtMS4zMzA5IDIuOTcyNi0yLjk3MjYtMS4zMzEtMi45NzI2LTIuOTcyNi0yLjk3MjZ6bTcuODcyOC05LjAwOThjLS4wMTcxIDAtLjAzNDIgMC0uMDUxMy4wMDAzLTEuNjQ5NS4wOTA0LTIuOTI5MyAxLjQ3NC0yLjg5MSAzLjEyNTZ2Ny45ODQ2YzAgMi4xNjcuOTUzNSAzLjQ4MjUgMi4zNTA1IDMuNzYzIDEuNjExOC4zMjY2IDMuMTgzMi0uNzE1MiAzLjUwOTgtMi4zMjcuMDQtLjE5NzQuMDYtLjM5ODMuMDU5My0uNTk5OHYtOC45NTg1Yy4wMDMtMS42NDc0LTEuMzMtMi45ODUyLTIuOTc3My0yLjk4ODJ6Ii8+PC9zdmc+","Google Tag Manager":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzI0NkZEQiIgZD0iTTEyLjAwMyAwYTMgMyAwIDAgMC0yLjEyMSA1LjEyMWw2Ljg2NSA2Ljg2NS00LjQ0NiA0LjU0MSAxLjc0NSAxLjgzNmEzLjQzMiAzLjQzMiAwIDAgMSAuNy43MzlsLjAxMi4wMTEtLjAwMS4wMDJhMy40MzIgMy40MzIgMCAwIDEgLjYwOSAxLjk1MyAzLjQzMiAzLjQzMiAwIDAgMS0uMDkuNzhsNy43NS03LjY0N2MuMDMxLS4wMjkuMDY3LS4wNS4wOTgtLjA4LjAyMy0uMDIzLjAzOC0uMDUyLjA2LS4wNzZhMi45OTQgMi45OTQgMCAwIDAtLjA2LTQuMTY2bC05LTlBMi45OSAyLjk5IDAgMCAwIDEyLjAwMyAwek04LjYzIDIuMTMzTC44OCA5LjgwOWEyLjk5OCAyLjk5OCAwIDAgMCAwIDQuMjM4bDcuNyA3Ljc1YTMuNDMyIDMuNDMyIDAgMCAxLS4wNzctLjcyOSAzLjQzMiAzLjQzMiAwIDAgMSAzLjQzMS0zLjQzMSAzLjQzMiAzLjQzMiAwIDAgMSAuODI2LjEwMWwtNS41MjMtNS44MSA0LjM3MS00LjM3My0yLjA4LTIuMDhjLS45MDMtLjkwNC0xLjE5My0yLjE4My0uODk4LTMuMzQyem0zLjMwNCAxNi4wMDRhMi45MzIgMi45MzIgMCAwIDAtMi45MzEgMi45MzFBMi45MzIgMi45MzIgMCAwIDAgMTEuOTM0IDI0YTIuOTMyIDIuOTMyIDAgMCAwIDIuOTMyLTIuOTMyIDIuOTMyIDIuOTMyIDAgMCAwLTIuOTMyLTIuOTMxeiIvPjwvc3ZnPg==","Google Business Profile":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNDQuNTkgNC4yMWE2My4yOCA2My4yOCAwIDAwNC4zMyAxMjAuOSA2Ny42IDY3LjYgMCAwMDMyLjM2LjM1IDU3LjEzIDU3LjEzIDAgMDAyNS45LTEzLjQ2IDU3LjQ0IDU3LjQ0IDAgMDAxNi0yNi4yNiA3NC4zMyA3NC4zMyAwIDAwMS42MS0zMy41OEg2NS4yN3YyNC42OWgzNC40N2EyOS43MiAyOS43MiAwIDAxLTEyLjY2IDE5LjUyIDM2LjE2IDM2LjE2IDAgMDEtMTMuOTMgNS41IDQxLjI5IDQxLjI5IDAgMDEtMTUuMSAwQTM3LjE2IDM3LjE2IDAgMDE0NCA5NS43NGEzOS4zIDM5LjMgMCAwMS0xNC41LTE5LjQyIDM4LjMxIDM4LjMxIDAgMDEwLTI0LjYzIDM5LjI1IDM5LjI1IDAgMDE5LjE4LTE0LjkxQTM3LjE3IDM3LjE3IDAgMDE3Ni4xMyAyN2EzNC4yOCAzNC4yOCAwIDAxMTMuNjQgOHE1LjgzLTUuOCAxMS42NC0xMS42M2MyLTIuMDkgNC4xOC00LjA4IDYuMTUtNi4yMkE2MS4yMiA2MS4yMiAwIDAwODcuMiA0LjU5YTY0IDY0IDAgMDAtNDIuNjEtLjM4eiIvPjxwYXRoIGZpbGw9IiNlMzM2MjkiIGQ9Ik00NC41OSA0LjIxYTY0IDY0IDAgMDE0Mi42MS4zNyA2MS4yMiA2MS4yMiAwIDAxMjAuMzUgMTIuNjJjLTIgMi4xNC00LjExIDQuMTQtNi4xNSA2LjIyUTk1LjU4IDI5LjIzIDg5Ljc3IDM1YTM0LjI4IDM0LjI4IDAgMDAtMTMuNjQtOCAzNy4xNyAzNy4xNyAwIDAwLTM3LjQ2IDkuNzQgMzkuMjUgMzkuMjUgMCAwMC05LjE4IDE0LjkxTDguNzYgMzUuNkE2My41MyA2My41MyAwIDAxNDQuNTkgNC4yMXoiLz48cGF0aCBmaWxsPSIjZjhiZDAwIiBkPSJNMy4yNiA1MS41YTYyLjkzIDYyLjkzIDAgMDE1LjUtMTUuOWwyMC43MyAxNi4wOWEzOC4zMSAzOC4zMSAwIDAwMCAyNC42M3EtMTAuMzYgOC0yMC43MyAxNi4wOGE2My4zMyA2My4zMyAwIDAxLTUuNS00MC45eiIvPjxwYXRoIGZpbGw9IiM1ODdkYmQiIGQ9Ik02NS4yNyA1Mi4xNWg1OS41MmE3NC4zMyA3NC4zMyAwIDAxLTEuNjEgMzMuNTggNTcuNDQgNTcuNDQgMCAwMS0xNiAyNi4yNmMtNi42OS01LjIyLTEzLjQxLTEwLjQtMjAuMS0xNS42MmEyOS43MiAyOS43MiAwIDAwMTIuNjYtMTkuNTRINjUuMjdjLS4wMS04LjIyIDAtMTYuNDUgMC0yNC42OHoiLz48cGF0aCBmaWxsPSIjMzE5ZjQzIiBkPSJNOC43NSA5Mi40cTEwLjM3LTggMjAuNzMtMTYuMDhBMzkuMyAzOS4zIDAgMDA0NCA5NS43NGEzNy4xNiAzNy4xNiAwIDAwMTQuMDggNi4wOCA0MS4yOSA0MS4yOSAwIDAwMTUuMSAwIDM2LjE2IDM2LjE2IDAgMDAxMy45My01LjVjNi42OSA1LjIyIDEzLjQxIDEwLjQgMjAuMSAxNS42MmE1Ny4xMyA1Ny4xMyAwIDAxLTI1LjkgMTMuNDcgNjcuNiA2Ny42IDAgMDEtMzIuMzYtLjM1IDYzIDYzIDAgMDEtMjMtMTEuNTlBNjMuNzMgNjMuNzMgMCAwMTguNzUgOTIuNHoiLz48L3N2Zz4=","Microsoft Clarity":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTgzRjYyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNNCAyMFYxME0xMCAyMFY0TTE2IDIwdi03TTIyIDIwSDIiLz48L3N2Zz4=","ChatGPT":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTgzRjYyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNNCA1aDE2djExSDlsLTUgNHpNOCAxMGg4TTggMTNoNSIvPjwvc3ZnPg==","Claude":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iI0Q5Nzc1NyIgZD0ibTQuNzE0NCAxNS45NTU1IDQuNzE3NC0yLjY0NzEuMDc5LS4yMzA3LS4wNzktLjEyNzVoLS4yMzA3bC0uNzg5My0uMDQ4Ni0yLjY5NTYtLjA3MjktMi4zMzc1LS4wOTcxLTIuMjY0Ni0uMTIxNC0uNTcwNy0uMTIxNS0uNTM0My0uNzA0Mi4wNTQ2LS4zNTIyLjQ3OTctLjMyMTguNjg2LjA2MDggMS41MTc5LjEwMzIgMi4yNzY3LjE1NzggMS42NTE0LjA5NzIgMi40NDY4LjI1NWguMzg4NmwuMDU0Ni0uMTU3OS0uMTMzNi0uMDk3MS0uMTAzMi0uMDk3Mkw2Ljk3MyA5LjgzNTZsLTIuNTUtMS42ODc5LTEuMzM1Ni0uOTcxNC0uNzIyNS0uNDkxOC0uMzY0My0uNDYxNC0uMTU3OC0xLjAwNzguNjU1Ny0uNzIyNS44ODAzLjA2MDcuMjI0Ni4wNjA3Ljg5MjUuNjg2IDEuOTA2NCAxLjQ3NTQgMi40ODkzIDEuODMzNi4zNjQzLjMwMzUuMTQ1Ny0uMTAzMi4wMTgyLS4wNzI4LS4xNjQtLjI3MzMtMS4zNTM5LTIuNDQ2Ny0xLjQ0NS0yLjQ4OTMtLjY0MzUtMS4wMzItLjE3LS42MTk0Yy0uMDYwNy0uMjU1LS4xMDMyLS40Njc0LS4xMDMyLS43Mjg1TDYuMjg3LjEzMzUgNi42OTk3IDBsLjk5NTcuMTMzNi40MTkuMzY0Mi42MTkyIDEuNDE0NyAxLjAwMTggMi4yMjgyIDEuNTU0MyAzLjAyOTYuNDU1My44OTg1LjI0MjkuODMxOC4wOTEuMjU1aC4xNTc5di0uMTQ1N2wuMTI3NS0xLjcwNi4yMzY4LTIuMDk0Ny4yMzA3LTIuNjk1Ny4wNzg5LS43NTg5LjM3NjQtLjkxMDcuNzQ2OC0uNDkxOC41ODI4LjI3OTMuNDc5Ny42ODYtLjA2NjguNDQzMy0uMjg1MyAxLjg1MTctLjU1ODYgMi45MDIxLS4zNjQzIDEuOTQyOWguMjEyNWwuMjQyOS0uMjQyOS45ODM1LTEuMzA1MyAxLjY1MTQtMi4wNjQzLjcyODYtLjgxOTYuODUtLjkwNDYuNTQ2NC0uNDMxMWgxLjAzMjFsLjc1OSAxLjEyOTMtLjM0IDEuMTY1Ny0xLjA2MjUgMS4zNDc4LS44ODA0IDEuMTQxNC0xLjI2MjggMS43LS43ODkzIDEuMzYuMDcyOS4xMDkzLjE4ODItLjAxODMgMi44NTM1LS42MDcgMS41NDIxLS4yNzk0IDEuODM5Ni0uMzE1Ny44MzE4LjM4ODYuMDkxLjM5NDYtLjMyNzguODA3NS0xLjk2Ny40ODU3LTIuMzA3Mi40NjE0LTMuNDM2NC44MTM2LS4wNDI1LjAzMDQuMDQ4Ni4wNjA3IDEuNTQ4Mi4xNDU3LjY2MTguMDM2NGgxLjYyMWwzLjAxNzUuMjI0Ny43ODkyLjUyMi40NzM2LjYzNzYtLjA3OS40ODU3LTEuMjE0Mi42MTkzLTEuNjM5My0uMzg4Ni0zLjgyNS0uOTEwNy0xLjMxMTMtLjMyNzloLS4xODIydi4xMDkzbDEuMDkyOSAxLjA2ODYgMi4wMDM1IDEuODA5MiAyLjUwNzUgMi4zMzE0LjEyNzUuNTc2OC0uMzIxOC40NTU0LS4zNC0uMDQ4Ni0yLjIwMzktMS42NTc1LS44NS0uNzQ2OC0xLjkyNDYtMS42MjFoLS4xMjc1di4xN2wuNDQzMi42NDk2IDIuMzQzNiAzLjUyMTQuMTIxNCAxLjA4MDctLjE3LjM1MjEtLjYwNzEuMjEyNS0uNjY3OS0uMTIxNC0xLjM3MjEtMS45MjQ2TDE0LjM4IDE3Ljk1OWwtMS4xNDE0LTEuOTQyOC0uMTM5Ny4wNzktLjY3NCA3LjI1NTItLjMxNTYuMzcwMy0uNzI4Ni4yNzkzLS42MDcxLS40NjE0LS4zMjE4LS43NDY4LjMyMTgtMS40NzUzLjM4ODYtMS45MjQ2LjMxNTctMS41My4yODUzLTEuOTAwNC4xNy0uNjMxNC0uMDEyMS0uMDQyNS0uMTM5Ny4wMTgyLTEuNDMyOCAxLjk2NzItMi4xNzk2IDIuOTQ0Ni0xLjcyNDMgMS44NDU2LS40MTI4LjE2NC0uNzE2NC0uMzcwNC4wNjY3LS42NjE4LjQwMDgtLjU4ODkgMi4zODYtMy4wMzU3IDEuNDM4OS0xLjg4Mi45MjktMS4wODY4LS4wMDYyLS4xNTc5aC0uMDU0NmwtNi4zMzg1IDQuMTE2NC0xLjEyOTMuMTQ1Ny0uNDg1Ny0uNDU1NC4wNjA4LS43NDY3LjIzMDctLjI0MjkgMS45MDY0LTEuMzExNFoiLz48L3N2Zz4=","Custom AI Assistants":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTgzRjYyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTIgM2wyIDYgNiAyLTYgMi0yIDYtMi02LTYtMiA2LTJ6Ii8+PC9zdmc+","Webhooks & APIs":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTgzRjYyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNOSA3VjNNMTUgN1YzTTcgN2gxMHY0YTUgNSAwIDAxLTEwIDB6TTEyIDE2djUiLz48L3N2Zz4=","Google Veo":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTgzRjYyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNNCA1aDE2djE0SDR6TTggNXYxNE0xNiA1djE0TTQgOWg0TTQgMTVoNE0xNiA5aDRNMTYgMTVoNCIvPjwvc3ZnPg==","Google Flow":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTgzRjYyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNNSA2aDZ2NUg1ek0xMyAxM2g2djVoLTZ6TTggMTF2NGg1Ii8+PC9zdmc+","CapCut":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTgzRjYyIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNNiA2bDEyIDEyTTE4IDZMNiAxOCIvPjxjaXJjbGUgY3g9IjYiIGN5PSI2IiByPSIyLjUiLz48Y2lyY2xlIGN4PSI2IiBjeT0iMTgiIHI9IjIuNSIvPjwvc3ZnPg==","Next.js":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzAwMDAwMCIgZD0iTTE4LjY2NSAyMS45NzhDMTYuNzU4IDIzLjI1NSAxNC40NjUgMjQgMTIgMjQgNS4zNzcgMjQgMCAxOC42MjMgMCAxMlM1LjM3NyAwIDEyIDBzMTIgNS4zNzcgMTIgMTJjMCAzLjU4My0xLjU3NCA2LjgwMS00LjA2NyA5LjAwMUw5LjIxOSA3LjJINy4ydjkuNTk2aDEuNjE1VjkuMjUxbDkuODUgMTIuNzI3Wm0tMy4zMzItOC41MzMgMS42IDIuMDYxVjcuMmgtMS42djYuMjQ1WiIvPjwvc3ZnPg==","React":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzE0OUVDQSIgZD0iTTE0LjIzIDEyLjAwNGEyLjIzNiAyLjIzNiAwIDAgMS0yLjIzNSAyLjIzNiAyLjIzNiAyLjIzNiAwIDAgMS0yLjIzNi0yLjIzNiAyLjIzNiAyLjIzNiAwIDAgMSAyLjIzNS0yLjIzNiAyLjIzNiAyLjIzNiAwIDAgMSAyLjIzNiAyLjIzNnptMi42NDgtMTAuNjljLTEuMzQ2IDAtMy4xMDcuOTYtNC44ODggMi42MjItMS43OC0xLjY1My0zLjU0Mi0yLjYwMi00Ljg4Ny0yLjYwMi0uNDEgMC0uNzgzLjA5My0xLjEwNi4yNzgtMS4zNzUuNzkzLTEuNjgzIDMuMjY0LS45NzMgNi4zNjVDMS45OCA4LjkxNyAwIDEwLjQyIDAgMTIuMDA0YzAgMS41OSAxLjk5IDMuMDk3IDUuMDQzIDQuMDMtLjcwNCAzLjExMy0uMzkgNS41ODguOTg4IDYuMzguMzIuMTg3LjY5LjI3NSAxLjEwMi4yNzUgMS4zNDUgMCAzLjEwNy0uOTYgNC44ODgtMi42MjQgMS43OCAxLjY1NCAzLjU0MiAyLjYwMyA0Ljg4NyAyLjYwMy40MSAwIC43ODMtLjA5IDEuMTA2LS4yNzUgMS4zNzQtLjc5MiAxLjY4My0zLjI2My45NzMtNi4zNjVDMjIuMDIgMTUuMDk2IDI0IDEzLjU5IDI0IDEyLjAwNGMwLTEuNTktMS45OS0zLjA5Ny01LjA0My00LjAzMi43MDQtMy4xMS4zOS01LjU4Ny0uOTg4LTYuMzgtLjMxOC0uMTg0LS42ODgtLjI3Ny0xLjA5Mi0uMjc4em0tLjAwNSAxLjA5di4wMDZjLjIyNSAwIC40MDYuMDQ0LjU1OC4xMjcuNjY2LjM4Mi45NTUgMS44MzUuNzMgMy43MDQtLjA1NC40Ni0uMTQyLjk0NS0uMjUgMS40NC0uOTYtLjIzNi0yLjAwNi0uNDE3LTMuMTA3LS41MzQtLjY2LS45MDUtMS4zNDUtMS43MjctMi4wMzUtMi40NDcgMS41OTItMS40OCAzLjA4Ny0yLjI5MiA0LjEwNS0yLjI5NXptLTkuNzcuMDJjMS4wMTIgMCAyLjUxNC44MDggNC4xMSAyLjI4LS42ODYuNzItMS4zNyAxLjUzNy0yLjAyIDIuNDQyLTEuMTA3LjExNy0yLjE1NC4yOTgtMy4xMTMuNTM4LS4xMTItLjQ5LS4xOTUtLjk2NC0uMjU0LTEuNDItLjIzLTEuODY4LjA1NC0zLjMyLjcxNC0zLjcwNy4xOS0uMDkuNC0uMTI3LjU2My0uMTMyem00Ljg4MiAzLjA1Yy40NTUuNDY4LjkxLjk5MiAxLjM2IDEuNTY0LS40NC0uMDItLjg5LS4wMzQtMS4zNDUtLjAzNC0uNDYgMC0uOTE1LjAxLTEuMzYuMDM0LjQ0LS41NzIuODk1LTEuMDk2IDEuMzQ1LTEuNTY1ek0xMiA4LjFjLjc0IDAgMS40NzcuMDM0IDIuMjAyLjA5My40MDYuNTgyLjgwMiAxLjIwMyAxLjE4MyAxLjg2LjM3Mi42NC43MSAxLjI5IDEuMDE4IDEuOTQ2LS4zMDguNjU1LS42NDYgMS4zMS0xLjAxMyAxLjk1LS4zOC42Ni0uNzczIDEuMjg4LTEuMTggMS44Ny0uNzI4LjA2My0xLjQ2Ni4wOTgtMi4yMS4wOTgtLjc0IDAtMS40NzctLjAzNS0yLjIwMi0uMDkzLS40MDYtLjU4Mi0uODAyLTEuMjA0LTEuMTgzLTEuODYtLjM3Mi0uNjQtLjcxLTEuMjktMS4wMTgtMS45NDYuMzAzLS42NTcuNjQ2LTEuMzEzIDEuMDEzLTEuOTU0LjM4LS42Ni43NzMtMS4yODYgMS4xOC0xLjg2OC43MjgtLjA2NCAxLjQ2Ni0uMDk4IDIuMjEtLjA5OHptLTMuNjM1LjI1NGMtLjI0LjM3Ny0uNDguNzYzLS43MDQgMS4xNi0uMjI1LjM5LS40MzUuNzgyLS42MzUgMS4xNzQtLjI2NS0uNjU2LS40OS0xLjMxLS42NzYtMS45NDcuNjQtLjE1IDEuMzE1LS4yODMgMi4wMTUtLjM4NnptNy4yNiAwYy42OTUuMTAzIDEuMzY1LjIzIDIuMDA2LjM4Ny0uMTguNjMyLS40MDUgMS4yODItLjY2IDEuOTMzLS4yLS4zOS0uNDEtLjc4My0uNjQtMS4xNzQtLjIyNS0uMzkyLS40NjUtLjc3NC0uNzA1LTEuMTQ2em0zLjA2My42NzVjLjQ4NC4xNS45NDQuMzE3IDEuMzc1LjQ5OCAxLjczMi43NCAyLjg1MiAxLjcwOCAyLjg1MiAyLjQ3Ni0uMDA1Ljc2OC0xLjEyNSAxLjc0LTIuODU3IDIuNDc1LS40Mi4xOC0uODguMzQyLTEuMzU1LjQ5My0uMjgtLjk1OC0uNjQ2LTEuOTU2LTEuMS0yLjk4LjQ1LTEuMDE3LjgxLTIuMDEgMS4wODUtMi45NjR6bS0xMy4zOTUuMDA0Yy4yNzguOTYuNjQ1IDEuOTU3IDEuMSAyLjk4LS40NSAxLjAxNy0uODEyIDIuMDEtMS4wODYgMi45NjQtLjQ4NC0uMTUtLjk0NC0uMzE4LTEuMzctLjUtMS43MzItLjczNy0yLjg1Mi0xLjcwNi0yLjg1Mi0yLjQ3NCAwLS43NjggMS4xMi0xLjc0MiAyLjg1Mi0yLjQ3Ni40Mi0uMTguODgtLjM0MiAxLjM1Ni0uNDk0em0xMS42NzggNC4yOGMuMjY1LjY1Ny40OSAxLjMxMi42NzYgMS45NDgtLjY0LjE1Ny0xLjMxNi4yOS0yLjAxNi4zOS4yNC0uMzc1LjQ4LS43NjIuNzA1LTEuMTU4LjIyNS0uMzkuNDM1LS43ODguNjM2LTEuMTh6bS05Ljk0NS4wMmMuMi4zOTIuNDEuNzgzLjY0IDEuMTc1LjIzLjM5LjQ2NS43NzIuNzA1IDEuMTQzLS42OTUtLjEwMi0xLjM2NS0uMjMtMi4wMDYtLjM4Ni4xOC0uNjMuNDA2LTEuMjgyLjY2LTEuOTMzek0xNy45MiAxNi4zMmMuMTEyLjQ5My4yLjk2OC4yNTQgMS40MjMuMjMgMS44NjgtLjA1NCAzLjMyLS43MTQgMy43MDgtLjE0Ny4wOS0uMzM4LjEyOC0uNTYzLjEyOC0xLjAxMiAwLTIuNTE0LS44MDctNC4xMS0yLjI4LjY4Ni0uNzIgMS4zNy0xLjUzNiAyLjAyLTIuNDQgMS4xMDctLjExOCAyLjE1NC0uMyAzLjExMy0uNTR6bS0xMS44My4wMWMuOTYuMjM0IDIuMDA2LjQxNSAzLjEwNy41MzIuNjYuOTA1IDEuMzQ1IDEuNzI3IDIuMDM1IDIuNDQ2LTEuNTk1IDEuNDgzLTMuMDkyIDIuMjk1LTQuMTEgMi4yOTUtLjIyLS4wMDUtLjQwNi0uMDUtLjU1My0uMTMyLS42NjYtLjM4LS45NTUtMS44MzQtLjczLTMuNzAzLjA1NC0uNDYuMTQyLS45NDQuMjUtMS40Mzh6bTQuNTYuNjRjLjQ0LjAyLjg5LjAzNCAxLjM0NS4wMzQuNDYgMCAuOTE1LS4wMSAxLjM2LS4wMzQtLjQ0LjU3Mi0uODk1IDEuMDk1LTEuMzQ1IDEuNTY1LS40NTUtLjQ3LS45MS0uOTkzLTEuMzYtMS41NjV6Ii8+PC9zdmc+","Node.js":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzMzOTkzMyIgZD0iTTExLjk5OCwyNGMtMC4zMjEsMC0wLjY0MS0wLjA4NC0wLjkyMi0wLjI0N2wtMi45MzYtMS43MzdjLTAuNDM4LTAuMjQ1LTAuMjI0LTAuMzMyLTAuMDgtMC4zODMgYzAuNTg1LTAuMjAzLDAuNzAzLTAuMjUsMS4zMjgtMC42MDRjMC4wNjUtMC4wMzcsMC4xNTEtMC4wMjMsMC4yMTgsMC4wMTdsMi4yNTYsMS4zMzljMC4wODIsMC4wNDUsMC4xOTcsMC4wNDUsMC4yNzIsMGw4Ljc5NS01LjA3NiBjMC4wODItMC4wNDcsMC4xMzQtMC4xNDEsMC4xMzQtMC4yMzhWNi45MjFjMC0wLjA5OS0wLjA1My0wLjE5Mi0wLjEzNy0wLjI0MmwtOC43OTEtNS4wNzJjLTAuMDgxLTAuMDQ3LTAuMTg5LTAuMDQ3LTAuMjcxLDAgTDMuMDc1LDYuNjhDMi45OSw2LjcyOSwyLjkzNiw2LjgyNSwyLjkzNiw2LjkyMXYxMC4xNWMwLDAuMDk3LDAuMDU0LDAuMTg5LDAuMTM5LDAuMjM1bDIuNDA5LDEuMzkyIGMxLjMwNywwLjY1NCwyLjEwOC0wLjExNiwyLjEwOC0wLjg5VjcuNzg3YzAtMC4xNDIsMC4xMTQtMC4yNTMsMC4yNTYtMC4yNTNoMS4xMTVjMC4xMzksMCwwLjI1NSwwLjExMiwwLjI1NSwwLjI1M3YxMC4wMjEgYzAsMS43NDUtMC45NSwyLjc0NS0yLjYwNCwyLjc0NWMtMC41MDgsMC0wLjkwOSwwLTIuMDI2LTAuNTUxTDIuMjgsMTguNjc1Yy0wLjU3LTAuMzI5LTAuOTIyLTAuOTQ1LTAuOTIyLTEuNjA0VjYuOTIxIGMwLTAuNjU5LDAuMzUzLTEuMjc1LDAuOTIyLTEuNjAzbDguNzk1LTUuMDgyYzAuNTU3LTAuMzE1LDEuMjk2LTAuMzE1LDEuODQ4LDBsOC43OTQsNS4wODJjMC41NywwLjMyOSwwLjkyNCwwLjk0NCwwLjkyNCwxLjYwMyB2MTAuMTVjMCwwLjY1OS0wLjM1NCwxLjI3My0wLjkyNCwxLjYwNGwtOC43OTQsNS4wNzhDMTIuNjQzLDIzLjkxNiwxMi4zMjQsMjQsMTEuOTk4LDI0eiBNMTkuMDk5LDEzLjk5MyBjMC0xLjktMS4yODQtMi40MDYtMy45ODctMi43NjNjLTIuNzMxLTAuMzYxLTMuMDA5LTAuNTQ4LTMuMDA5LTEuMTg3YzAtMC41MjgsMC4yMzUtMS4yMzMsMi4yNTgtMS4yMzMgYzEuODA3LDAsMi40NzMsMC4zODksMi43NDcsMS42MDdjMC4wMjQsMC4xMTUsMC4xMjksMC4xOTksMC4yNDcsMC4xOTloMS4xNDFjMC4wNzEsMCwwLjEzOC0wLjAzMSwwLjE4Ni0wLjA4MSBjMC4wNDgtMC4wNTQsMC4wNzQtMC4xMjMsMC4wNjctMC4xOTZjLTAuMTc3LTIuMDk4LTEuNTcxLTMuMDc2LTQuMzg4LTMuMDc2Yy0yLjUwOCwwLTQuMDA0LDEuMDU4LTQuMDA0LDIuODMzIGMwLDEuOTI1LDEuNDg4LDIuNDU3LDMuODk1LDIuNjk1YzIuODgsMC4yODIsMy4xMDMsMC43MDMsMy4xMDMsMS4yNjljMCwwLjk4My0wLjc4OSwxLjQwMi0yLjY0MiwxLjQwMiBjLTIuMzI3LDAtMi44MzktMC41ODQtMy4wMTEtMS43NDJjLTAuMDItMC4xMjQtMC4xMjYtMC4yMTUtMC4yNTMtMC4yMTVoLTEuMTM3Yy0wLjE0MSwwLTAuMjU0LDAuMTEyLTAuMjU0LDAuMjUzIGMwLDEuNDgyLDAuODA2LDMuMjQ4LDQuNjU1LDMuMjQ4QzE3LjUwMSwxNy4wMDcsMTkuMDk5LDE1LjkxLDE5LjA5OSwxMy45OTN6Ii8+PC9zdmc+","PHP":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzc3N0JCNCIgZD0iTTcuMDEgMTAuMjA3aC0uOTQ0bC0uNTE1IDIuNjQ4aC44MzhjLjU1NiAwIC45Ny0uMTA1IDEuMjQyLS4zMTQuMjcyLS4yMS40NTUtLjU1OS41NS0xLjA0OS4wOTItLjQ3LjA1LS44MDItLjEyNC0uOTk1LS4xNzUtLjE5My0uNTIzLS4yOS0xLjA0Ny0uMjl6TTEyIDUuNjg4QzUuMzczIDUuNjg4IDAgOC41MTQgMCAxMnM1LjM3MyA2LjMxMyAxMiA2LjMxM1MyNCAxNS40ODYgMjQgMTJjMC0zLjQ4Ni01LjM3My02LjMxMi0xMi02LjMxMnptLTMuMjYgNy40NTFjLS4yNjEuMjUtLjU3NS40MzgtLjkxNy41NTEtLjMzNi4xMDgtLjc2NS4xNjQtMS4yODUuMTY0SDUuMzU3bC0uMzI3IDEuNjgxSDMuNjUybDEuMjMtNi4zMjZoMi42NWMuNzk3IDAgMS4zNzguMjA5IDEuNzQ0LjYyOC4zNjYuNDE4LjQ3NiAxLjAwMi4zMyAxLjc1MmEyLjgzNiAyLjgzNiAwIDAgMS0uMzA1Ljg0N2MtLjE0My4yNTUtLjMzLjQ5LS41NjEuNzAzem00LjAyNC43MTVsLjU0My0yLjc5OWMuMDYzLS4zMTguMDM5LS41MzYtLjA2OC0uNjUxLS4xMDctLjExNi0uMzM2LS4xNzQtLjY4Ny0uMTc0SDExLjQ2bC0uNzA0IDMuNjI1SDkuMzg4bDEuMjMtNi4zMjdoMS4zNjdsLS4zMjcgMS42ODJoMS4yMThjLjc2NyAwIDEuMjk1LjEzNCAxLjU4Ni40MDFzLjM3OC43LjI2MyAxLjI5OWwtLjU3MiAyLjk0NGgtMS4zODl6bTcuNTk3LTIuMjY1YTIuNzgyIDIuNzgyIDAgMCAxLS4zMDUuODQ3Yy0uMTQzLjI1NS0uMzMuNDktLjU2MS43MDNhMi40NCAyLjQ0IDAgMCAxLS45MTcuNTUxYy0uMzM2LjEwOC0uNzY1LjE2NC0xLjI4Ni4xNjRoLTEuMThsLS4zMjcgMS42ODJoLTEuMzc4bDEuMjMtNi4zMjZoMi42NDljLjc5NyAwIDEuMzc4LjIwOSAxLjc0NC42MjguMzY2LjQxNy40NzcgMS4wMDEuMzMxIDEuNzUxek0xNy43NjYgMTAuMjA3aC0uOTQzbC0uNTE2IDIuNjQ4aC44MzhjLjU1NyAwIC45NzEtLjEwNSAxLjI0Mi0uMzE0LjI3Mi0uMjEuNDU1LS41NTkuNTUxLTEuMDQ5LjA5Mi0uNDcuMDQ5LS44MDItLjEyNS0uOTk1cy0uNTI0LS4yOS0xLjA0Ny0uMjl6Ii8+PC9zdmc+","HTML5":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iI0UzNEYyNiIgZD0iTTEuNSAwaDIxbC0xLjkxIDIxLjU2M0wxMS45NzcgMjRsLTguNTY0LTIuNDM4TDEuNSAwem03LjAzMSA5Ljc1bC0uMjMyLTIuNzE4IDEwLjA1OS4wMDMuMjMtMi42MjJMNS40MTIgNC40MWwuNjk4IDguMDFoOS4xMjZsLS4zMjYgMy40MjYtMi45MS44MDQtMi45NTUtLjgxLS4xODgtMi4xMUg2LjI0OGwuMzMgNC4xNzFMMTIgMTkuMzUxbDUuMzc5LTEuNDQzLjc0NC04LjE1N0g4LjUzMXoiLz48L3N2Zz4=","CSS":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsPSIjMTU3MkI2IiBkPSJNMTguODE0IDExNC4xMjNMOC43NiAxLjM1MmgxMTAuNDhsLTEwLjA2NCAxMTIuNzU0LTQ1LjI0MyAxMi41NDMtNDUuMTE5LTEyLjUyNnoiLz48cGF0aCBmaWxsPSIjMzNBOURDIiBkPSJNNjQuMDAxIDExNy4wNjJsMzYuNTU5LTEwLjEzNiA4LjYwMS05Ni4zNTRoLTQ1LjE2djEwNi40OXoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNjQuMDAxIDUxLjQyOWgxOC4zMDJsMS4yNjQtMTQuMTYzSDY0LjAwMVYyMy40MzVoMzQuNjgybC0uMzMyIDMuNzExLTMuNCAzOC4xMTRoLTMwLjk1VjUxLjQyOXoiLz48cGF0aCBmaWxsPSIjRUJFQkVCIiBkPSJNNjQuMDgzIDg3LjM0OWwtLjA2MS4wMTgtMTUuNDAzLTQuMTU5LS45ODUtMTEuMDMxSDMzLjc1MmwxLjkzNyAyMS43MTcgMjguMzMxIDcuODYzLjA2My0uMDE4di0xNC4zOXoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNODEuMTI3IDY0LjY3NWwtMS42NjYgMTguNTIyLTE1LjQyNiA0LjE2NHYxNC4zOWwyOC4zNTQtNy44NTguMjA4LTIuMzM3IDIuNDA2LTI2Ljg4MUg4MS4xMjd6Ii8+PHBhdGggZmlsbD0iI0VCRUJFQiIgZD0iTTY0LjA0OCAyMy40MzV2MTMuODMxSDMwLjY0bC0uMjc3LTMuMTA4LS42My03LjAxMi0uMzMxLTMuNzExaDM0LjY0NnptLS4wNDcgMjcuOTk2djEzLjgzMUg0OC43OTJsLS4yNzctMy4xMDgtLjYzMS03LjAxMi0uMzMtMy43MTFoMTYuNDQ3eiIvPjwvc3ZnPg==","JavaScript":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iI0VBQjMwOCIgZD0iTTAgMGgyNHYyNEgwVjB6bTIyLjAzNCAxOC4yNzZjLS4xNzUtMS4wOTUtLjg4OC0yLjAxNS0zLjAwMy0yLjg3My0uNzM2LS4zNDUtMS41NTQtLjU4NS0xLjc5Ny0xLjE0LS4wOTEtLjMzLS4xMDUtLjUxLS4wNDYtLjcwNS4xNS0uNjQ2LjkxNS0uODQgMS41MTUtLjY2LjM5LjEyLjc1LjQyLjk3Ni45IDEuMDM0LS42NzYgMS4wMzQtLjY3NiAxLjc1NS0xLjEyNS0uMjctLjQyLS40MDQtLjYwMS0uNTg2LS43OC0uNjMtLjcwNS0xLjQ2OS0xLjA2NS0yLjgzNC0xLjAzNGwtLjcwNS4wODljLS42NzYuMTY1LTEuMzIuNTI1LTEuNzEgMS4wMDUtMS4xNCAxLjI5MS0uODExIDMuNTQxLjU2OSA0LjQ3MSAxLjM2NSAxLjAyIDMuMzYxIDEuMjQ0IDMuNjE2IDIuMjA1LjI0IDEuMTctLjg3IDEuNTQ1LTEuOTY2IDEuNDEtLjgxMS0uMTgtMS4yNi0uNTg2LTEuNzU1LTEuMzM2bC0xLjgzIDEuMDUxYy4yMS40OC40NS42ODkuODEgMS4xMDkgMS43NCAxLjc1NiA2LjA5IDEuNjY2IDYuODcxLTEuMDA0LjAyOS0uMDkuMjQtLjcwNS4wNzQtMS42NWwuMDQ2LjA2N3ptLTguOTgzLTcuMjQ1aC0yLjI0OGMwIDEuOTM4LS4wMDkgMy44NjQtLjAwOSA1LjgwNSAwIDEuMjMyLjA2MyAyLjM2My0uMTM4IDIuNzExLS4zMy42ODktMS4xOC42MDEtMS41NjYuNDgtLjM5Ni0uMTk2LS41OTctLjQ2Ni0uODMtLjg1NS0uMDYzLS4xMDUtLjExLS4xOTYtLjEyNy0uMTk2bC0xLjgyNSAxLjEyNWMuMzA1LjYzLjc1IDEuMTcyIDEuMzI0IDEuNTE3Ljg1NS41MSAyLjAwNC42NzUgMy4yMDcuNDA1Ljc4My0uMjI2IDEuNDU4LS42OTEgMS44MTEtMS40MTEuNTEtLjkzLjQwMi0yLjA3LjM5Ny0zLjM0Ni4wMTItMi4wNTQgMC00LjEwOSAwLTYuMTc5bC4wMDQtLjA1NnoiLz48L3N2Zz4=","GitHub":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzE4MTcxNyIgZD0iTTEyIC4yOTdjLTYuNjMgMC0xMiA1LjM3My0xMiAxMiAwIDUuMzAzIDMuNDM4IDkuOCA4LjIwNSAxMS4zODUuNi4xMTMuODItLjI1OC44Mi0uNTc3IDAtLjI4NS0uMDEtMS4wNC0uMDE1LTIuMDQtMy4zMzguNzI0LTQuMDQyLTEuNjEtNC4wNDItMS42MUM0LjQyMiAxOC4wNyAzLjYzMyAxNy43IDMuNjMzIDE3LjdjLTEuMDg3LS43NDQuMDg0LS43MjkuMDg0LS43MjkgMS4yMDUuMDg0IDEuODM4IDEuMjM2IDEuODM4IDEuMjM2IDEuMDcgMS44MzUgMi44MDkgMS4zMDUgMy40OTUuOTk4LjEwOC0uNzc2LjQxNy0xLjMwNS43Ni0xLjYwNS0yLjY2NS0uMy01LjQ2Ni0xLjMzMi01LjQ2Ni01LjkzIDAtMS4zMS40NjUtMi4zOCAxLjIzNS0zLjIyLS4xMzUtLjMwMy0uNTQtMS41MjMuMTA1LTMuMTc2IDAgMCAxLjAwNS0uMzIyIDMuMyAxLjIzLjk2LS4yNjcgMS45OC0uMzk5IDMtLjQwNSAxLjAyLjAwNiAyLjA0LjEzOCAzIC40MDUgMi4yOC0xLjU1MiAzLjI4NS0xLjIzIDMuMjg1LTEuMjMuNjQ1IDEuNjUzLjI0IDIuODczLjEyIDMuMTc2Ljc2NS44NCAxLjIzIDEuOTEgMS4yMyAzLjIyIDAgNC42MS0yLjgwNSA1LjYyNS01LjQ3NSA1LjkyLjQyLjM2LjgxIDEuMDk2LjgxIDIuMjIgMCAxLjYwNi0uMDE1IDIuODk2LS4wMTUgMy4yODYgMCAuMzE1LjIxLjY5LjgyNS41N0MyMC41NjUgMjIuMDkyIDI0IDE3LjU5MiAyNCAxMi4yOTdjMC02LjYyNy01LjM3My0xMi0xMi0xMiIvPjwvc3ZnPg==","Vercel":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzAwMDAwMCIgZD0ibTEyIDEuNjA4IDEyIDIwLjc4NEgwWiIvPjwvc3ZnPg==","Salesforce":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsPSIjMDBBMUUwIiBkPSJNNTMuMDEgMzEuNDRjMy45OC00LjE0IDkuNTEtNi43MSAxNS42NC02LjcxIDguMTQgMCAxNS4yNCA0LjU0IDE5LjAyIDExLjI4YTI2LjI2IDI2LjI2IDAgMDExMC43NS0yLjI5YzE0LjY4IDAgMjYuNTggMTIuMDEgMjYuNTggMjYuODEgMCAxNC44MS0xMS45IDI2LjgyLTI2LjU4IDI2LjgyLTEuNzkgMC0zLjU0LS4xOC01LjI0LS41Mi0zLjMzIDUuOTQtOS42OCA5Ljk1LTE2Ljk2IDkuOTUtMy4wNSAwLTUuOTMtLjctOC41LTEuOTYtMy4zOCA3Ljk0LTExLjI0IDEzLjUxLTIwLjQxIDEzLjUxLTkuNTUgMC0xNy42OC02LjA0LTIwLjgtMTQuNTEtMS4zNi4yOS0yLjc4LjQ0LTQuMjMuNDQtMTEuMzcgMC0yMC41OC05LjMxLTIwLjU4LTIwLjc5IDAtNy43IDQuMTQtMTQuNDIgMTAuMjktMTguMDFhMjMuNzI3IDIzLjcyNyAwIDAxLTEuOTctOS41MWMwLTEzLjIxIDEwLjcyLTIzLjkyIDIzLjk1LTIzLjkyIDcuNzYtLjAxIDE0LjY3IDMuNjkgMTkuMDQgOS40MSIvPjxwYXRoIGZpbGw9IiNGRkYiIGQ9Ik0xOS41NiA2Ni43OGMtLjA4LjIuMDMuMjQuMDUuMjguMjMuMTcuNDcuMjkuNy40MyAxLjI2LjY3IDIuNDQuODYgMy42OS44NiAyLjUzIDAgNC4xLTEuMzUgNC4xLTMuNTF2LS4wNGMwLTItMS43Ny0yLjczLTMuNDQtMy4yNWwtLjIyLS4wN2MtMS4yNS0uNDEtMi4zNC0uNzYtMi4zNC0xLjU4di0uMDRjMC0uNzEuNjMtMS4yMyAxLjYxLTEuMjMgMS4wOSAwIDIuMzguMzYgMy4yMS44MiAwIDAgLjI0LjE2LjMzLS4wOC4wNS0uMTMuNDctMS4yNi41MS0xLjM4LjA1LS4xMy0uMDQtLjIzLS4xMi0uMjgtLjk1LS41OC0yLjI2LS45Ny0zLjYyLS45N2gtLjI1Yy0yLjMxIDAtMy45MyAxLjQtMy45MyAzLjR2LjA0YzAgMi4xMSAxLjc4IDIuOCAzLjQ1IDMuMjhsLjI3LjA4YzEuMjIuMzcgMi4yNy43IDIuMjcgMS41NXYuMDRjMCAuNzgtLjY4IDEuMzctMS43OCAxLjM3LS40MyAwLTEuNzktLjAxLTMuMjYtLjk0LS4xOC0uMS0uMjgtLjE4LS40Mi0uMjYtLjA3LS4wNS0uMjUtLjEyLS4zMy4xMWwtLjQ4IDEuMzd6TTU2LjU5IDY2Ljc4Yy0uMDguMi4wMy4yNC4wNS4yOC4yMy4xNy40Ny4yOS43LjQzIDEuMjYuNjcgMi40NC44NiAzLjY5Ljg2IDIuNTMgMCA0LjEtMS4zNSA0LjEtMy41MXYtLjA0YzAtMi0xLjc3LTIuNzMtMy40NC0zLjI1bC0uMjItLjA3Yy0xLjI1LS40MS0yLjM0LS43Ni0yLjM0LTEuNTh2LS4wNGMwLS43MS42My0xLjIzIDEuNjEtMS4yMyAxLjA5IDAgMi4zOC4zNiAzLjIxLjgyIDAgMCAuMjQuMTYuMzMtLjA4LjA1LS4xMy40Ny0xLjI2LjUxLTEuMzguMDUtLjEzLS4wNC0uMjMtLjEyLS4yOC0uOTUtLjU4LTIuMjYtLjk3LTMuNjItLjk3aC0uMjVjLTIuMzEgMC0zLjkzIDEuNC0zLjkzIDMuNHYuMDRjMCAyLjExIDEuNzggMi44IDMuNDUgMy4yOGwuMjcuMDhjMS4yMi4zNyAyLjI3LjcgMi4yNyAxLjU1di4wNGMwIC43OC0uNjggMS4zNy0xLjc4IDEuMzctLjQzIDAtMS43OS0uMDEtMy4yNi0uOTQtLjE4LS4xLS4yOC0uMTgtLjQyLS4yNi0uMDUtLjAzLS4yNi0uMTEtLjMzLjExbC0uNDggMS4zN3pNODEuODYgNjIuNTRjMCAxLjIyLS4yMyAyLjE5LS42OCAyLjg3LS40NC42Ny0xLjEyIDEtMi4wNSAxLS45NCAwLTEuNjEtLjMzLTIuMDUtMS0uNDQtLjY4LS42Ny0xLjY1LS42Ny0yLjg3IDAtMS4yMi4yMi0yLjE4LjY3LTIuODYuNDQtLjY3IDEuMTEtLjk5IDIuMDUtLjk5Ljk0IDAgMS42MS4zMiAyLjA2Ljk5LjQ0LjY3LjY3IDEuNjMuNjcgMi44Nm0yLjExLTIuMjdjLS4yMS0uNy0uNTMtMS4zMi0uOTYtMS44M2E0LjUzIDQuNTMgMCAwMC0xLjYyLTEuMjNjLS42NC0uMy0xLjQxLS40NS0yLjI2LS40NS0uODYgMC0xLjYyLjE1LTIuMjYuNDUtLjY1LjMtMS4xOS43Mi0xLjYyIDEuMjMtLjQzLjUyLS43NSAxLjEzLS45NiAxLjgzLS4yMS43LS4zMSAxLjQ2LS4zMSAyLjI3cy4xIDEuNTcuMzEgMi4yNy41MyAxLjMyLjk2IDEuODNjLjQzLjUyLjk4LjkzIDEuNjIgMS4yMi42NS4yOSAxLjQxLjQ0IDIuMjYuNDQuODYgMCAxLjYyLS4xNSAyLjI2LS40NC42NC0uMjkgMS4xOS0uNzEgMS42Mi0xLjIyLjQzLS41MS43NS0xLjEzLjk2LTEuODMuMjEtLjcuMzEtMS40Ni4zMS0yLjI3cy0uMS0xLjU4LS4zMS0yLjI3TTEwMS4zMSA2Ni4wOGMtLjA3LS4yMS0uMjctLjEzLS4yNy0uMTMtLjMxLjEyLS42My4yMy0uOTguMjgtLjM1LjA1LS43NC4wOC0xLjE2LjA4LTEuMDIgMC0xLjgzLS4zLTIuNDItLjktLjU4LS42LS45MS0xLjU3LS45MS0yLjg5IDAtMS4yLjI5LTIuMS44MS0yLjc4LjUxLS42OCAxLjMtMS4wMyAyLjM0LTEuMDMuODcgMCAxLjU0LjEgMi4yMy4zMiAwIDAgLjE3LjA3LjI1LS4xNS4xOC0uNTEuMzItLjg4LjUyLTEuNDQuMDYtLjE2LS4wOC0uMjMtLjEzLS4yNS0uMjctLjExLS45Mi0uMjgtMS40MS0uMzUtLjQ2LS4wNy0uOTktLjExLTEuNTgtLjExLS44OSAwLTEuNjguMTUtMi4zNS40NS0uNjcuMy0xLjI1LjcxLTEuNyAxLjIzYTUuMyA1LjMgMCAwMC0xLjAzIDEuODNjLS4yMy43LS4zNCAxLjQ2LS4zNCAyLjI3IDAgMS43NS40NyAzLjE3IDEuNDEgNC4yLjkzIDEuMDQgMi4zNCAxLjU3IDQuMTcgMS41NyAxLjA4IDAgMi4xOS0uMjIgMi45OS0uNTMgMCAwIC4xNS0uMDcuMDktLjI1bC0uNTMtMS40MnpNMTA1LjAxIDYxLjM2Yy4xLS42OC4yOS0xLjI1LjU4LTEuNjkuNDQtLjY3IDEuMS0xLjA0IDIuMDQtMS4wNHMxLjU2LjM3IDIgMS4wNGMuMy40NC40MiAxLjAzLjQ3IDEuNjloLTUuMDl6bTcuMS0xLjQ5Yy0uMTgtLjY4LS42Mi0xLjM2LS45Mi0xLjY3LS40Ni0uNS0uOTEtLjg0LTEuMzYtMS4wM2E1LjIgNS4yIDAgMDAtMi4wNS0uNDFjLS44OSAwLTEuNy4xNS0yLjM2LjQ2LS42Ni4zMS0xLjIxLjczLTEuNjUgMS4yNi0uNDMuNTItLjc2IDEuMTUtLjk3IDEuODUtLjIxLjctLjMxIDEuNDctLjMxIDIuMjggMCAuODIuMTEgMS41OS4zMiAyLjI4LjIyLjcuNTcgMS4zMSAxLjA0IDEuODIuNDcuNTEgMS4wNy45MSAxLjggMS4xOS43Mi4yOCAxLjU5LjQyIDIuNTkuNDIgMi4wNi0uMDEgMy4xNS0uNDcgMy42LS43MS4wOC0uMDQuMTUtLjEyLjA2LS4zNGwtLjQ3LTEuMzFjLS4wNy0uMTktLjI3LS4xMi0uMjctLjEyLS41MS4xOS0xLjI0LjUzLTIuOTMuNTMtMS4xMSAwLTEuOTMtLjMzLTIuNDQtLjg0LS41My0uNTItLjc5LTEuMjktLjgzLTIuMzhsNy4xNS4wMXMuMTkgMCAuMjEtLjE5Yy4wMS0uMS4yNS0xLjQ5LS4yMS0zLjF6TTQ3Ljc3IDYxLjM2Yy4xLS42OC4yOS0xLjI1LjU4LTEuNjkuNDQtLjY3IDEuMS0xLjA0IDIuMDQtMS4wNHMxLjU2LjM3IDIgMS4wNGMuMjkuNDQuNDIgMS4wMy40NyAxLjY5aC01LjA5em03LjExLTEuNDljLS4xOC0uNjgtLjYyLTEuMzYtLjkxLTEuNjctLjQ2LS41LS45MS0uODQtMS4zNi0xLjAzYTUuMiA1LjIgMCAwMC0yLjA1LS40MWMtLjg5IDAtMS43LjE1LTIuMzYuNDYtLjY2LjMxLTEuMjEuNzMtMS42NSAxLjI2LS40My41Mi0uNzYgMS4xNS0uOTcgMS44NS0uMjEuNy0uMzEgMS40Ny0uMzEgMi4yOCAwIC44Mi4xMSAxLjU5LjMyIDIuMjguMjIuNy41NyAxLjMxIDEuMDQgMS44Mi40Ny41MSAxLjA3LjkxIDEuOCAxLjE5LjcyLjI4IDEuNTkuNDIgMi41OS40MiAyLjA2LS4wMSAzLjE1LS40NyAzLjYtLjcxLjA4LS4wNC4xNS0uMTIuMDYtLjM0bC0uNDctMS4zMWMtLjA3LS4xOS0uMjctLjEyLS4yNy0uMTItLjUxLjE5LTEuMjQuNTMtMi45My41My0xLjExIDAtMS45My0uMzMtMi40NC0uODQtLjUzLS41Mi0uNzktMS4yOS0uODMtMi4zOGw3LjE1LjAxcy4xOSAwIC4yMS0uMTljMC0uMS4yNC0xLjQ5LS4yMi0zLjF6TTMyLjMyIDY2LjA0Yy0uMjgtLjIyLS4zMi0uMjgtLjQxLS40Mi0uMTQtLjIyLS4yMS0uNTMtLjIxLS45MyAwLS42My4yMS0xLjA4LjY0LTEuMzgtLjAxIDAgLjYxLS41NCAyLjA3LS41MiAxLjAyLjAxIDEuOTQuMTcgMS45NC4xN3YzLjI1cy0uOTEuMTktMS45My4yNmMtMS40Ni4wOC0yLjEtLjQzLTIuMS0uNDNtMi44NS01LjAyYy0uMjktLjAyLS42Ny0uMDMtMS4xMi0uMDMtLjYxIDAtMS4yLjA4LTEuNzYuMjMtLjU2LjE1LTEuMDYuMzgtMS40OS42OS0uNDMuMzEtLjc4LjcxLTEuMDQgMS4xOC0uMjUuNDctLjM4IDEuMDMtLjM4IDEuNjUgMCAuNjMuMTEgMS4xOC4zMyAxLjYzLjIyLjQ1LjUzLjgzLjkzIDEuMTIuNC4yOS44OS41IDEuNDYuNjMuNTYuMTMgMS4yLjE5IDEuODkuMTkuNzMgMCAxLjQ2LS4wNiAyLjE3LS4xOC43LS4xMiAxLjU2LS4yOSAxLjgtLjM1cy41LS4xMy41LS4xM2MuMTgtLjA0LjE2LS4yMy4xNi0uMjN2LTYuNTRjMC0xLjQzLS4zOC0yLjUtMS4xNC0zLjE1LS43NS0uNjYtMS44NS0uOTktMy4yOC0uOTktLjU0IDAtMS40LjA3LTEuOTEuMTggMCAwLTEuNTYuMy0yLjIuOCAwIDAtLjE0LjA5LS4wNi4yOGwuNTEgMS4zNmMuMDYuMTguMjMuMTIuMjMuMTJzLjA1LS4wMi4xMi0uMDZjMS4zOC0uNzUgMy4xMS0uNzMgMy4xMS0uNzMuNzcgMCAxLjM3LjE1IDEuNzcuNDYuMzkuMy41OS43NS41OSAxLjd2LjNjLS42My0uMDgtMS4xOS0uMTMtMS4xOS0uMTNNOTIuODEgNTcuMzRhLjIwMS4yMDEgMCAwMC0uMTEtLjI2Yy0uMTItLjA1LS43My0uMTgtMS4yLS4yMS0uOS0uMDUtMS40LjEtMS44NC4zLS40NC4yLS45My41Mi0xLjIxLjg5di0uODdjMC0uMTItLjA5LS4yMi0uMjEtLjIyaC0xLjgzYy0uMTIgMC0uMjEuMS0uMjEuMjJ2MTAuNjZjMCAuMTIuMS4yMi4yMi4yMmgxLjg4Yy4xMiAwIC4yMi0uMS4yMi0uMjJ2LTUuMzNjMC0uNzEuMDgtMS40My4yNC0xLjg4LjE1LS40NC4zNy0uOC42My0xLjA1cy41Ni0uNDMuODgtLjUzYy4zMy0uMS43LS4xNC45Ni0uMTQuMzcgMCAuNzkuMS43OS4xLjE0LjAyLjIxLS4wNy4yNi0uMTkuMTEtLjMyLjQ2LTEuMy41My0xLjQ5Ii8+PHBhdGggZmlsbD0iI0ZGRiIgZD0iTTc1LjE4IDUyLjRjLS4yMy0uMDctLjQ0LS4xMi0uNzEtLjE3LS4yNy0uMDUtLjYtLjA3LS45Ny0uMDctMS4yOSAwLTIuMzEuMzctMy4wMyAxLjA5LS43MS43Mi0xLjE5IDEuODEtMS40NCAzLjI0bC0uMDkuNDhoLTEuNjJzLS4yLS4wMS0uMjQuMjFsLS4yNyAxLjQ5Yy0uMDIuMTQuMDQuMjMuMjMuMjNoMS41OGwtMS42IDguOTRjLS4xMi43Mi0uMjcgMS4zMS0uNDMgMS43Ni0uMTYuNDQtLjMxLjc3LS41IDEuMDItLjE4LjIzLS4zNS40LS42NS41LS4yNS4wOC0uNTMuMTItLjg0LjEyLS4xNyAwLS40LS4wMy0uNTctLjA2LS4xNy0uMDMtLjI2LS4wNy0uMzktLjEyIDAgMC0uMTgtLjA3LS4yNi4xMS0uMDYuMTUtLjQ4IDEuMzEtLjUzIDEuNDUtLjA1LjE0LjAyLjI1LjExLjI5LjIxLjA3LjM3LjEyLjY1LjE5LjQuMDkuNzMuMSAxLjA1LjEuNjYgMCAxLjI2LS4wOSAxLjc1LS4yNy41LS4xOC45My0uNSAxLjMyLS45Mi40Mi0uNDYuNjgtLjk0LjkzLTEuNi4yNS0uNjUuNDYtMS40Ni42My0yLjRsMS42MS05LjExaDIuMzVzLjIuMDEuMjQtLjIxbC4yNy0xLjQ5Yy4wMi0uMTQtLjA0LS4yMy0uMjMtLjIzaC0yLjI5Yy4wMS0uMDUuMTItLjg2LjM4LTEuNjEuMTEtLjMyLjMyLS41OC41LS43Ni4xOC0uMTguMzgtLjMuNi0uMzcuMjMtLjA3LjQ4LS4xMS43Ny0uMTEuMjEgMCAuNDMuMDIuNTkuMDYuMjIuMDUuMzEuMDcuMzcuMDkuMjMuMDcuMjcgMCAuMzEtLjExbC41NS0xLjVjLjA2LS4xNy0uMDgtLjI0LS4xMy0uMjZNNDMuMjYgNjcuODVjMCAuMTItLjA5LjIyLS4yMS4yMmgtMS45Yy0uMTIgMC0uMi0uMS0uMi0uMjJWNTIuNmMwLS4xMi4wOC0uMjIuMi0uMjJoMS45Yy4xMiAwIC4yMS4xLjIxLjIydjE1LjI1eiIvPjwvc3ZnPg==","Microsoft Azure":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImF6dXJlLW9yaWdpbmFsLWEiIHgxPSI2MC45MTkiIHkxPSI5LjYwMiIgeDI9IjE4LjY2NyIgeTI9IjEzNC40MjMiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjMTE0QThCIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMDY2OUJDIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImF6dXJlLW9yaWdpbmFsLWIiIHgxPSI3NC4xMTciIHkxPSI2Ny43NzIiIHgyPSI2NC4zNDQiIHkyPSI3MS4wNzYiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLW9wYWNpdHk9Ii4zIi8+PHN0b3Agb2Zmc2V0PSIuMDcxIiBzdG9wLW9wYWNpdHk9Ii4yIi8+PHN0b3Agb2Zmc2V0PSIuMzIxIiBzdG9wLW9wYWNpdHk9Ii4xIi8+PHN0b3Agb2Zmc2V0PSIuNjIzIiBzdG9wLW9wYWNpdHk9Ii4wNSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1vcGFjaXR5PSIwIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImF6dXJlLW9yaWdpbmFsLWMiIHgxPSI2OC43NDIiIHkxPSI1Ljk2MSIgeDI9IjExNS4xMjIiIHkyPSIxMjkuNTI1IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agc3RvcC1jb2xvcj0iIzNDQ0JGNCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzI4OTJERiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik00Ni4wOS4wMDJoNDAuNjg1TDQ0LjU0MSAxMjUuMTM3YTYuNDg1IDYuNDg1IDAgMDEtNi4xNDYgNC40MTNINi43MzNhNi40ODIgNi40ODIgMCAwMS01LjI2Mi0yLjY5OSA2LjQ3NCA2LjQ3NCAwIDAxLS44NzYtNS44NDhMMzkuOTQ0IDQuNDE0QTYuNDg4IDYuNDg4IDAgMDE0Ni4wOSAweiIgZmlsbD0idXJsKCNhenVyZS1vcmlnaW5hbC1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLjU4NyA0LjQ2OCkgc2NhbGUoLjkxOTA0KSIvPjxwYXRoIGQ9Ik05Ny4yOCA4MS42MDdIMzcuOTg3YTIuNzQzIDIuNzQzIDAgMDAtMS44NzQgNC43NTFsMzguMSAzNS41NjJhNS45OTEgNS45OTEgMCAwMDQuMDg3IDEuNjFoMzMuNTc0eiIgZmlsbD0iIzAwNzhkNCIvPjxwYXRoIGQ9Ik00Ni4wOS4wMDJBNi40MzQgNi40MzQgMCAwMDM5LjkzIDQuNUwuNjQ0IDEyMC44OTdhNi40NjkgNi40NjkgMCAwMDYuMTA2IDguNjUzaDMyLjQ4YTYuOTQyIDYuOTQyIDAgMDA1LjMyOC00LjUzMWw3LjgzNC0yMy4wODkgMjcuOTg1IDI2LjEwMWE2LjYxOCA2LjYxOCAwIDAwNC4xNjUgMS41MTloMzYuMzk2bC0xNS45NjMtNDUuNjE2LTQ2LjUzMy4wMTFMODYuOTIyLjAwMnoiIGZpbGw9InVybCgjYXp1cmUtb3JpZ2luYWwtYikiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC41ODcgNC40NjgpIHNjYWxlKC45MTkwNCkiLz48cGF0aCBkPSJNOTguMDU1IDQuNDA4QTYuNDc2IDYuNDc2IDAgMDA5MS45MTcuMDAySDQ2LjU3NWE2LjQ3OCA2LjQ3OCAwIDAxNi4xMzcgNC40MDZsMzkuMzUgMTE2LjU5NGE2LjQ3NiA2LjQ3NiAwIDAxLTYuMTM3IDguNTVoNDUuMzQ0YTYuNDggNi40OCAwIDAwNi4xMzYtOC41NXoiIGZpbGw9InVybCgjYXp1cmUtb3JpZ2luYWwtYykiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC41ODcgNC40NjgpIHNjYWxlKC45MTkwNCkiLz48L3N2Zz4=","Amazon Web Services":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KCTxwYXRoIGZpbGw9IiMyNTJmM2UiIGQ9Ik0zNi4zNzkgNTMuNjRjMCAxLjU2LjE2OCAyLjgyNS40NjUgMy43NS4zMzYuOTI2Ljc1OCAxLjkzOCAxLjM0NyAzLjAzMi4yMDcuMzM2LjI5My42NzIuMjkzLjk2OSAwIC40MTgtLjI1NC44NC0uOCAxLjI2MWwtMi42NTMgMS43N2MtLjM3OS4yNS0uNzU4LjM3OS0xLjA5My4zNzktLjQyMiAwLS44NDQtLjIxMS0xLjI2Ni0uNTlhMTMuMjggMTMuMjggMCAwIDEtMS41MTYtMS45OCAzNC4xNTMgMzQuMTUzIDAgMCAxLTEuMzA0LTIuNDg1Yy0zLjI4MiAzLjg3NS03LjQxIDUuODEzLTEyLjM4IDUuODEzLTMuNTM1IDAtNi4zNTUtMS4wMTItOC40MjEtMy4wMzItMi4wNjMtMi4wMjMtMy4xMTQtNC43MTgtMy4xMTQtOC4wODYgMC0zLjU3OCAxLjI2Mi02LjQ4NCAzLjgzMy04LjY3MSAyLjU2Ni0yLjE5MiA1Ljk3Ni0zLjI4NiAxMC4zMTYtMy4yODYgMS40MyAwIDIuOTAyLjEyNSA0LjQ2LjMzNiAxLjU2LjIxMSAzLjE2MS41NDcgNC44NDUuOTI2di0zLjA3NGMwLTMuMi0uNjc2LTUuNDMtMS45OC02LjczNEMyNi4wNjEgMzIuNjMzIDIzLjc4OCAzMiAyMC41NDYgMzJjLTEuNDczIDAtMi45ODguMTY4LTQuNTQ3LjU0N2EzMy40MTYgMzMuNDE2IDAgMCAwLTQuNTQ3IDEuNDMzYy0uNjc2LjI5My0xLjE4LjQ2MS0xLjQ3My41NDctLjI5Ni4wODItLjUwNy4xMjUtLjY3NS4xMjUtLjU5IDAtLjg4My0uNDIyLS44ODMtMS4zMDR2LTIuMDYzYzAtLjY3Ni4wODItMS4xOC4yOTMtMS40NzYuMjEtLjI5My41OS0uNTg2IDEuMTgtLjg4MyAxLjQ3Mi0uNzU4IDMuMjQyLTEuMzkgNS4zMDQtMS44OTUgMi4wNjMtLjU0NyA0LjI1NC0uOCA2LjU3LS44IDUuMDA4IDAgOC42NzIgMS4xMzYgMTEuMDMyIDMuNDEgMi4zMTYgMi4yNzMgMy40OTIgNS43MjYgMy40OTIgMTAuMzU5djEzLjY0Wm0tMTcuMDk0IDYuNDAzYzEuMzg3IDAgMi44Mi0uMjU0IDQuMzM2LS43NTggMS41MTYtLjUwOCAyLjg2My0xLjQzMyA0LTIuNjk1LjY3Mi0uOCAxLjE4LTEuNjg0IDEuNDMtMi42OTUuMjU0LTEuMDEyLjQyMi0yLjIzLjQyMi0zLjY2NXYtMS43NjVhMzQuNDAxIDM0LjQwMSAwIDAgMC0zLjg3MS0uNzE5IDMxLjgxNiAzMS44MTYgMCAwIDAtMy45NjEtLjI1Yy0yLjgyIDAtNC44ODMuNTQ3LTYuMjc0IDEuNjg0LTEuMzg3IDEuMTM2LTIuMDYyIDIuNzM0LTIuMDYyIDQuODQgMCAxLjk4LjUwNCAzLjQ1MyAxLjU1OCA0LjQ2NCAxLjAxMiAxLjA1MSAyLjQ4NSAxLjU1OSA0LjQyMiAxLjU1OVptMzMuODA5IDQuNTQ3Yy0uNzU4IDAtMS4yNjItLjEyNS0xLjU5OC0uNDIyLS4zNC0uMjU0LS42MzMtLjg0LS44ODctMS42NEw0MC43MTUgMjkuOThjLS4yNS0uODQzLS4zOC0xLjM5LS4zOC0xLjY4NyAwLS42NzIuMzM3LTEuMDUgMS4wMTMtMS4wNWg0LjEyNWMuOCAwIDEuMzQ3LjEyNCAxLjY0NC40MjEuMzM2LjI1LjU5Ljg0Ljg0IDEuNjRsNy4wNzQgMjcuODc2IDYuNTctMjcuODc1Yy4yMDgtLjg0LjQ2Mi0xLjM5Ljc5Ny0xLjY0LjM0LS4yNTUuOTMtLjQyMyAxLjY4OC0uNDIzaDMuMzY3Yy44IDAgMS4zNDguMTI1IDEuNjg0LjQyMi4zMzYuMjUuNjMzLjg0LjggMS42NGw2LjY1MyAyOC4yMTIgNy4yODUtMjguMjExYy4yNS0uODQuNTQ3LTEuMzkuODQtMS42NC4zMzYtLjI1NS44ODctLjQyMyAxLjY0NC0uNDIzaDMuOTE0Yy42NzYgMCAxLjA1NS4zMzYgMS4wNTUgMS4wNTEgMCAuMjEtLjA0My40MjItLjA4Ni42NzYtLjA0My4yNTQtLjEyNS41OS0uMjkzIDEuMDVMODAuODAxIDYyLjU3Yy0uMjU0Ljg0LS41NDcgMS4zODctLjg4NyAxLjY0LS4zMzYuMjU1LS44ODMuNDIzLTEuNTk4LjQyM2gtMy42MmMtLjgwMSAwLTEuMzQ4LS4xMy0xLjY4NC0uNDIyLS4zNC0uMjk3LS42MzMtLjg0NC0uODAxLTEuNjg0bC02LjUyNy0yNy4xNi02LjQ4NSAyNy4xMTdjLS4yMS44NDQtLjQ2IDEuMzkxLS44IDEuNjg0LS4zMzcuMjk3LS45MjYuNDIyLTEuNjg0LjQyMlptNTQuMTA1IDEuMTM3Yy0yLjE4NyAwLTQuMzc5LS4yNTQtNi40ODQtLjc1OC0yLjEwNi0uNTA0LTMuNzQ2LTEuMDU1LTQuODQtMS42ODQtLjY3Ni0uMzc5LTEuMTM3LS44LTEuMzA1LTEuMThhMi45MTkgMi45MTkgMCAwIDEtLjI1NC0xLjE4di0yLjE0OGMwLS44ODIuMzM2LTEuMzA0Ljk3LTEuMzA0LjI1IDAgLjUwMy4wNDMuNzU3LjEyOS4yNS4wODIuNjI5LjI1IDEuMDUuNDE4YTIzLjEwMiAyMy4xMDIgMCAwIDAgNC42MzQgMS40NzZjMS42ODMuMzM2IDMuMzI0LjUwNCA1LjAxMS41MDQgMi42NTMgMCA0LjcxNS0uNDY1IDYuMTQ1LTEuMzkgMS40MzMtLjkyNiAyLjE5MS0yLjI3NCAyLjE5MS00IDAtMS4xOC0uMzc5LTIuMTQ1LTEuMTM2LTIuOTQ2LS43NTgtLjgtMi4xOTItMS41MTYtNC4yNTQtMi4xOTFsLTYuMTA2LTEuODk1Yy0zLjA3NC0uOTY5LTUuMzQ4LTIuMzk4LTYuNzM0LTQuMjkzLTEuMzktMS44NTUtMi4xMDYtMy45MTgtMi4xMDYtNi4xMDUgMC0xLjc3LjM4LTMuMzI4IDEuMTM3LTQuNjc2YTEwLjgyOSAxMC44MjkgMCAwIDEgMy4wMzEtMy40NTNjMS4yNjItLjk2NSAyLjY5Ni0xLjY4NCA0LjM4LTIuMTg4IDEuNjgzLS41MDQgMy40NTItLjcxNSA1LjMwNC0uNzE1LjkyNiAwIDEuODk0LjA0MyAyLjgyLjE2OC45NjkuMTI1IDEuODUyLjI5MyAyLjczOC40NjEuODQuMjExIDEuNjQxLjQyMiAyLjM5OS42NzYuNzU4LjI1NCAxLjM0OC41MDQgMS43Ny43NTguNTkuMzM2IDEuMDExLjY3MiAxLjI2MSAxLjA1LjI1NC4zNC4zNzkuODAyLjM3OSAxLjM5MXYxLjk4YzAgLjg4NC0uMzM2IDEuMzQ4LS45NjkgMS4zNDgtLjMzNiAwLS44ODMtLjE3MS0xLjU5Ny0uNTA3LTIuNDAzLTEuMDk0LTUuMDk4LTEuNjQxLTguMDg2LTEuNjQxLTIuMzk5IDAtNC4yOTMuMzc5LTUuNTk4IDEuMTgtMS4zMDkuNzk3LTEuOTggMi4wMi0xLjk4IDMuNzQ2IDAgMS4xOC40MjEgMi4xOTEgMS4yNjEgMi45ODguODQ0LjggMi40MDMgMS42MDIgNC42MzMgMi4zMTZsNS45OCAxLjg5NWMzLjAzMi45NjkgNS4yMiAyLjMxNiA2LjUyNCA0LjA0MyAxLjMwNSAxLjcyNyAxLjkzOCAzLjcwNyAxLjkzOCA1Ljg5NSAwIDEuODEyLS4zOCAzLjQ1My0xLjA5NCA0Ljg4Mi0uNzU4IDEuNDM0LTEuNzcgMi42OTYtMy4wNzQgMy43MDctMS4zMDUgMS4wNTEtMi44NjQgMS44MDktNC42NzIgMi4zNi0xLjg5NS41ODYtMy44NzUuODgzLTYuMDI0Ljg4M1ptMCAwIi8+Cgk8cGF0aCBmaWxsPSIjZjkwIiBkPSJNMTE4IDczLjM0OGMtNC40MzIuMDYzLTkuNjY0IDEuMDUyLTEzLjYyMSAzLjgzMi0xLjIyMy44ODMtMS4wMTIgMi4wNjIuMzM2IDEuODk0IDQuNTA4LS41NDcgMTQuNDQtMS43MjYgMTYuMjEuNTQ3IDEuNzcgMi4yMy0xLjk3NiAxMS42Mi0zLjY2MyAxNS43OS0uNTA0IDEuMjYuNTkgMS43NjkgMS43MjYuOCA3LjQxLTYuMjMxIDkuMzQ4LTE5LjI0MiA3LjgzMi0yMS4xMzctLjc1Ny0uOTI1LTQuMzg4LTEuNzktOC44Mi0xLjcyNnpNMS42MyA3NS44NTljLS45MjcuMTE2LTEuMzQ3IDEuMjM2LS4zNjggMi4xMjEgMTYuNTA4IDE0LjkwMiAzOC4zNTkgMjMuODcyIDYyLjYxMyAyMy44NzIgMTcuMzA1IDAgMzcuNDMtNS40MyA1MS4yODEtMTUuNjYgMi4yNzMtMS42ODguMjk3LTQuMjU0LTIuMDItMy4yMDQtMTUuNTM0IDYuNTctMzIuNDIxIDkuNzctNDcuNzg4IDkuNzctMjIuNzc4IDAtNDQuOC02LjI3My02Mi42NTMtMTYuNjMzLS4zOS0uMjMxLS43NTUtLjMwNC0xLjA2NC0uMjY2eiIvPgo8L3N2Zz4=","Google Workspace":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNDQuNTkgNC4yMWE2My4yOCA2My4yOCAwIDAwNC4zMyAxMjAuOSA2Ny42IDY3LjYgMCAwMDMyLjM2LjM1IDU3LjEzIDU3LjEzIDAgMDAyNS45LTEzLjQ2IDU3LjQ0IDU3LjQ0IDAgMDAxNi0yNi4yNiA3NC4zMyA3NC4zMyAwIDAwMS42MS0zMy41OEg2NS4yN3YyNC42OWgzNC40N2EyOS43MiAyOS43MiAwIDAxLTEyLjY2IDE5LjUyIDM2LjE2IDM2LjE2IDAgMDEtMTMuOTMgNS41IDQxLjI5IDQxLjI5IDAgMDEtMTUuMSAwQTM3LjE2IDM3LjE2IDAgMDE0NCA5NS43NGEzOS4zIDM5LjMgMCAwMS0xNC41LTE5LjQyIDM4LjMxIDM4LjMxIDAgMDEwLTI0LjYzIDM5LjI1IDM5LjI1IDAgMDE5LjE4LTE0LjkxQTM3LjE3IDM3LjE3IDAgMDE3Ni4xMyAyN2EzNC4yOCAzNC4yOCAwIDAxMTMuNjQgOHE1LjgzLTUuOCAxMS42NC0xMS42M2MyLTIuMDkgNC4xOC00LjA4IDYuMTUtNi4yMkE2MS4yMiA2MS4yMiAwIDAwODcuMiA0LjU5YTY0IDY0IDAgMDAtNDIuNjEtLjM4eiIvPjxwYXRoIGZpbGw9IiNlMzM2MjkiIGQ9Ik00NC41OSA0LjIxYTY0IDY0IDAgMDE0Mi42MS4zNyA2MS4yMiA2MS4yMiAwIDAxMjAuMzUgMTIuNjJjLTIgMi4xNC00LjExIDQuMTQtNi4xNSA2LjIyUTk1LjU4IDI5LjIzIDg5Ljc3IDM1YTM0LjI4IDM0LjI4IDAgMDAtMTMuNjQtOCAzNy4xNyAzNy4xNyAwIDAwLTM3LjQ2IDkuNzQgMzkuMjUgMzkuMjUgMCAwMC05LjE4IDE0LjkxTDguNzYgMzUuNkE2My41MyA2My41MyAwIDAxNDQuNTkgNC4yMXoiLz48cGF0aCBmaWxsPSIjZjhiZDAwIiBkPSJNMy4yNiA1MS41YTYyLjkzIDYyLjkzIDAgMDE1LjUtMTUuOWwyMC43MyAxNi4wOWEzOC4zMSAzOC4zMSAwIDAwMCAyNC42M3EtMTAuMzYgOC0yMC43MyAxNi4wOGE2My4zMyA2My4zMyAwIDAxLTUuNS00MC45eiIvPjxwYXRoIGZpbGw9IiM1ODdkYmQiIGQ9Ik02NS4yNyA1Mi4xNWg1OS41MmE3NC4zMyA3NC4zMyAwIDAxLTEuNjEgMzMuNTggNTcuNDQgNTcuNDQgMCAwMS0xNiAyNi4yNmMtNi42OS01LjIyLTEzLjQxLTEwLjQtMjAuMS0xNS42MmEyOS43MiAyOS43MiAwIDAwMTIuNjYtMTkuNTRINjUuMjdjLS4wMS04LjIyIDAtMTYuNDUgMC0yNC42OHoiLz48cGF0aCBmaWxsPSIjMzE5ZjQzIiBkPSJNOC43NSA5Mi40cTEwLjM3LTggMjAuNzMtMTYuMDhBMzkuMyAzOS4zIDAgMDA0NCA5NS43NGEzNy4xNiAzNy4xNiAwIDAwMTQuMDggNi4wOCA0MS4yOSA0MS4yOSAwIDAwMTUuMSAwIDM2LjE2IDM2LjE2IDAgMDAxMy45My01LjVjNi42OSA1LjIyIDEzLjQxIDEwLjQgMjAuMSAxNS42MmE1Ny4xMyA1Ny4xMyAwIDAxLTI1LjkgMTMuNDcgNjcuNiA2Ny42IDAgMDEtMzIuMzYtLjM1IDYzIDYzIDAgMDEtMjMtMTEuNTlBNjMuNzMgNjMuNzMgMCAwMTguNzUgOTIuNHoiLz48L3N2Zz4=","Dropbox":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzAwNjFGRiIgZD0iTTYgMS44MDdMMCA1LjYyOWw2IDMuODIyIDYuMDAxLTMuODIyTDYgMS44MDd6TTE4IDEuODA3bC02IDMuODIyIDYgMy44MjIgNi0zLjgyMi02LTMuODIyek0wIDEzLjI3NGw2IDMuODIyIDYuMDAxLTMuODIyTDYgOS40NTJsLTYgMy44MjJ6TTE4IDkuNDUybC02IDMuODIyIDYgMy44MjIgNi0zLjgyMi02LTMuODIyek02IDE4LjM3MWw2LjAwMSAzLjgyMiA2LTMuODIyLTYtMy44MjJMNiAxOC4zNzF6Ii8+PC9zdmc+","Wasabi Cloud Storage":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzAxQ0QzRSIgZD0iTTIwLjQ4MyAzLjUxN0ExMS45MSAxMS45MSAwIDAgMCAxMiAwYTExLjkxIDExLjkxIDAgMCAwLTguNDgzIDMuNTE3QTExLjkxIDExLjkxIDAgMCAwIDAgMTJhMTEuOTEgMTEuOTEgMCAwIDAgMy41MTcgOC40ODNBMTEuOTEgMTEuOTEgMCAwIDAgMTIgMjRhMTEuOTEgMTEuOTEgMCAwIDAgOC40ODMtMy41MTdBMTEuOTEgMTEuOTEgMCAwIDAgMjQgMTJhMTEuOTEgMTEuOTEgMCAwIDAtMy41MTctOC40ODNabTEuMjkgNy4zODctNS4xNi00LjY4My01LjI4NSA0Ljk4NC0yLjc3NCAyLjYxNVY5LjkzMmw0LjIwNi0zLjk5NCAzLjE0Ni0yLjk2OWMzLjE2MyAxLjM3OSA1LjQ3OCA0LjM2NSA1Ljg2NyA3LjkzNXptLS4wODggMi44MjhhMTAuNjMyIDEwLjYzMiAwIDAgMS0xLjAyNSAyLjk1MWwtMi45NTItMi42Njh2LTMuODdabS04LjE4My0xMS40Ny0yLjIyNyAyLjEwMy0yLjczOSAyLjU5OHYtNC4xN0E5Ljc5OCA5Ljc5OCAwIDAgMSAxMiAyLjE1NWMuNTEzIDAgMS4wMDcuMDM1IDEuNTAyLjEwNnpNNi4zOTggMTMuODkxbC00LjA4My0zLjY1OGE5Ljc0NCA5Ljc0NCAwIDAgMSAxLjA3OC0yLjk4N0w2LjM5OCA5Ljk1em0wLTkuOTY4djMuMTI5bC0xLjc1LTEuNTczYTguNjIzIDguNjIzIDAgMCAxIDEuNzUtMS41NTZabS00LjE4OSA5LjEwMiA1LjI4NCA0LjczNiA1LjMwMi00Ljk4MyAyLjc0LTIuNTk4djMuODE3bC03LjQyMyA3LjAxNmE5LjgyMyA5LjgyMyAwIDAgMS01LjkwMy03Ljk4OFptOC4zMDYgOC42OTUgNS4wMi00Ljc1NHY0LjIwNmE5LjgzMyA5LjgzMyAwIDAgMS0zLjU1My42NTRjLS40OTUgMC0uOTktLjAzNS0xLjQ2Ny0uMTA2em03LjE3Ni0xLjcxNHYtMy4xMWwxLjcxNCAxLjU1NWE5LjYwNCA5LjYwNCAwIDAgMS0xLjcxNCAxLjU1NXoiLz48L3N2Zz4=","Hostinger":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzY3M0RFNiIgZD0iTTE2LjQxNSAwdjcuMTZsNS43ODUgMy4zODRWMi45NDlMMTYuNDE1IDBaTTEuOCAwdjExLjIzN2gxOC44MTVMMTQuODkgOC4wOWwtNy40NTctLjAwM1YzLjAyNEwxLjggMFptMTQuNjE1IDIwLjg5NHYtNS4wMTlsLTcuNTE0LS4wMDVjLjAwNy4wMzMtNS44Mi0zLjE5Ny01LjgyLTMuMTk3bDE5LjExOS4wOTFWMjRsLTUuNzg1LTMuMTA2Wk0xLjggMTMuNTUxdjcuMzQzbDUuNjMzIDIuOTQ5di02Ljk4OEwxLjggMTMuNTUxWiIvPjwvc3ZnPg=="};
  const TECH_TABS = {
    marketing: { title:'Reach the right customers.',
      description:'Generate qualified leads, understand customer behaviour and improve campaign performance with connected advertising and analytics platforms.',
      tools:['Meta Ads Manager','Google Ads','Google Analytics 4','Google Tag Manager','Google Business Profile','Microsoft Clarity'] },
    ai: { title:'Turn enquiries into opportunities.',
      description:'Qualify leads, automate customer conversations, create content and connect your daily business operations through intelligent automation.',
      tools:['ChatGPT','Claude','Custom AI Assistants','Webhooks & APIs','Google Veo','Google Flow','CapCut'] },
    web: { title:'Build a better digital experience.',
      description:'Create high-performing websites, custom applications and scalable software designed around your business requirements.',
      tools:['Next.js','React','Node.js','PHP','HTML5','CSS','JavaScript','GitHub','Vercel'] },
    cloud: { title:'Keep your business connected.',
      description:'Manage customer relationships, cloud infrastructure, business data and secure storage with scalable technology solutions.',
      tools:['Salesforce','Microsoft Azure','Amazon Web Services','Google Workspace','Dropbox','Wasabi Cloud Storage','Hostinger'] }
  };
  const techTabs = [...document.querySelectorAll('#osm-technology .osm-tech-tab')];
  const techPanel = $('osm-tech-panel');
  function showTech(cat) {
    const d = TECH_TABS[cat];
    if (!d || !techPanel) return;
    techTabs.forEach(t => {
      const on = t.dataset.category === cat;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on) techPanel.setAttribute('aria-labelledby', t.id);
    });
    $('osm-tech-title').textContent = d.title;
    $('osm-tech-description').textContent = d.description;
    if ($('osm-tech-grid')) $('osm-tech-grid').innerHTML = d.tools.map((n, i) => `<li class="osm-tech-card" style="--delay:${i * 35}ms"><span class="osm-tech-logo"><img src="${TECH_LOGO[n]}" alt="" width="32" height="32"></span><span class="osm-tech-name">${esc(n)}</span></li>`).join('');
  }
  techTabs.forEach((t, i) => {
    t.addEventListener('click', () => showTech(t.dataset.category));
    t.addEventListener('keydown', e => {
      const k = { ArrowRight:(i + 1) % techTabs.length, ArrowLeft:(i - 1 + techTabs.length) % techTabs.length, Home:0, End:techTabs.length - 1 }[e.key];
      if (k === undefined) return;
      e.preventDefault();
      showTech(techTabs[k].dataset.category);
      techTabs[k].focus();
    });
  });
  showTech('marketing');

  /* Hero numbers. Supplied by One Shot Marketing. Keep the source records before launch. */
  const STATS = [
    { to:45, suffix:'', label:'Immigration consultancies served across Canada' },
    { to:150, suffix:'+', label:'Businesses served' },
    { to:65, suffix:'K+', label:'Leads generated for clients' },
    { to:8, suffix:'+', label:'Years in business' }
  ];
  if ($('heroStats')) $('heroStats').innerHTML = STATS.map(s => `<div class="hx-stat"><dt>${esc(s.label)}</dt><dd><span class="count" data-to="${s.to}" data-suffix="${esc(s.suffix)}">${s.to}${esc(s.suffix)}</span></dd></div>`).join('');

  /* Client strip. Every business we built a website or ran marketing for, in strip.json. The build swaps in
     the list and each logo file (taken from the client's own website or supplied by the client). */
  const STRIP_DATA = [{"n": "TNC Immigration"}, {"n": "Campus Destination"}, {"n": "S2 Mortgage Group", "logo": "/assets/img/client-s2mortgage.webp"}, {"n": "Dee’s Touchh"}, {"n": "Rankease"}, {"n": "Commune One Immigration", "bg": "#213747", "logo": "/assets/img/client-communeoneimmigration.webp"}, {"n": "TDOT Group", "logo": "/assets/img/client-tdotgroup.webp"}, {"n": "Dee’s Language Lounge"}, {"n": "Point B Immigration"}, {"n": "IK Bar"}, {"n": "Vancouver Filmmaker", "bg": "#0a0a0a", "logo": "/assets/img/client-vancouverfilmmaker.webp"}, {"n": "Unnaggi Films"}, {"n": "City South Dental", "logo": "/assets/img/client-citysouth-dental.webp"}, {"n": "Destination Gateway Immigration", "logo": "/assets/img/client-destination-gateway-immg.webp"}, {"n": "Dream Beauty"}, {"n": "Topland Express", "logo": "/assets/img/client-toplandexpress.webp"}, {"n": "Argus Immigration", "logo": "/assets/img/client-argusimmigration.webp"}, {"n": "Care Insurance & Financial", "bg": "#000000", "logo": "/assets/img/client-careinsurance.webp"}, {"n": "Valente Infrastructure", "bg": "#f9f8f4", "logo": "/assets/img/client-valenteinf.webp"}, {"n": "Lone Wolf Bar", "bg": "#000000", "logo": "/assets/img/client-lonewolfbar.webp"}, {"n": "ICC Immigration", "bg": "#000000", "logo": "/assets/img/client-icc-immigration.webp"}, {"n": "Prompt Plumbing", "logo": "/assets/img/client-promptplumbingltd.webp"}, {"n": "Wallmount Masters", "bg": "#0b0b0b", "logo": "/assets/img/client-wallmountmasters.webp"}, {"n": "Panpacific Immigration", "logo": "/assets/img/client-panpacificimmigration.webp"}, {"n": "Azizi Forex Exchange", "bg": "#000000", "logo": "/assets/img/client-azizifx.webp"}, {"n": "Chilli N Chopsticks", "logo": "/assets/img/client-chillichopsticks.webp"}, {"n": "Ultimate HR", "bg": "#ecede7", "logo": "/assets/img/client-theultimatehr.webp"}, {"n": "AICS Immigration", "bg": "#282f3b", "logo": "/assets/img/client-aicsimmigration.webp"}, {"n": "SHG Group", "logo": "/assets/img/client-shggroup.webp"}, {"n": "Revon", "logo": "/assets/img/client-revon.webp"}, {"n": "Karnal Consultancy", "logo": "/assets/img/client-karnal-consultancy.webp"}, {"n": "Marshall Drywall", "logo": "/assets/img/client-marshalldrywall.webp"}, {"n": "TDOT IT Solutions", "logo": "/assets/img/client-tdotitsolutions.webp"}, {"n": "Jeera Truly Indian", "logo": "/assets/img/client-jeeratrulyindian.webp"}, {"n": "Sand2Snow Immigration", "bg": "#000000", "logo": "/assets/img/client-sand2snow-immigration.webp"}, {"n": "JB26 Plumbing & Heating", "bg": "#0a0a0a", "logo": "/assets/img/client-jb26plumbing.webp"}, {"n": "SCRS", "bg": "#2258df", "logo": "/assets/img/client-scrsservices.webp"}, {"n": "Stucco Décor", "logo": "/assets/img/client-stuccodecor.webp"}, {"n": "Anahat Custom Glass & Closets", "logo": "/assets/img/client-anahatbuildingsupply.webp"}, {"n": "Firki Restaurant", "bg": "#0c1824", "logo": "/assets/img/client-firki-restaurant.webp"}, {"n": "Survivors Protective Services", "bg": "#faf9f5", "logo": "/assets/img/client-survivorsprotectiveservices.webp"}, {"n": "Malang", "bg": "#111111", "logo": "/assets/img/client-malangmississauga.webp"}, {"n": "TDOT Civil", "bg": "#000000", "logo": "/assets/img/client-tdotcivil.webp"}, {"n": "Shake and Grill", "logo": "/assets/img/client-shake-and-grill.webp"}, {"n": "Duo Dental"}, {"n": "Shalom Wellness"}];
  const CLIENT_STRIP = STRIP_DATA.map(c => [c.n, true]);
  /* Strip logos for clients without a results card. bg matches the logo's own background. */
  const STRIP_LOGOS = {
    'Point B Immigration': { logo:'/assets/img/client-point-b-immigration.webp' },
    'IK Bar': { logo:'/assets/img/client-ik-bar.webp', bg:'#040605' },
    'Unnaggi Films': { logo:'/assets/img/client-unnaggi-films.webp', bg:'#221B4F' },
    'Dream Beauty': { logo:'/assets/img/client-dream-beauty.webp' }
  };
  STRIP_DATA.forEach(c => { if (c.logo) STRIP_LOGOS[c.n] = { logo:c.logo, bg:c.bg }; });
  const logoOf = n => STRIP_LOGOS[n] || RESULTS.find(r => r.client === n) || {};

  /* FAQ. status 'pending' shows only in the preview view, and the demo assistant never uses it.
     keys: words the demo assistant matches against a typed question. */
  const FAQ = [
    { q:'What does One Shot Marketing do?', status:'verified', keys:['what','do','services','offer','help','marketing','automation','software','it'],
      a:'We run your marketing and build the systems behind it. That covers Meta and Google ads, SEO, social media and websites, plus AI assistants, lead follow-up, CRM setup, client portals and IT support.' },
    { q:'How much does it cost?', status:'verified', keys:['cost','price','pricing','fee','fees','budget','charge','expensive','much','quote','rates'],
      a:'Every plan is priced around your goals and the systems you need. After the free audit call, you get a written plan with the exact cost, before any work starts.' },
    { q:'How soon will I see results?', status:'verified', keys:['soon','fast','quick','long','results','when','timeline','time','weeks','months'],
      a:'It depends on the channel. Paid ads can start bringing enquiries soon after campaigns go live, while SEO builds over several months. As one example, Mira, the AI assistant we built for TNC Immigration, brought in 100 leads in its first 15 days.' },
    { q:'Are there long contracts?', status:'pending', keys:['contract','contracts','commitment','lock','cancel','term','minimum','notice'],
      a:'Answer needed from One Shot Marketing: minimum term and notice period.' },
    { q:'How do we get started?', status:'verified', keys:['start','started','begin','audit','call','book','first','step','process'],
      a:'It starts with a free 30-minute audit call. We then send a written plan that lists what to automate first, which tools to use and the cost. Nothing is built until you approve it.' },
    { q:'Do you work with regulated businesses?', status:'verified', keys:['regulated','compliance','cicc','fsra','immigration','mortgage','insurance','dental','rules','legal'],
      a:'Yes. Many of our clients are immigration consultancies, mortgage brokerages, insurance advisors and dental clinics. We check ads and content against CICC, FSRA and dental advertising rules before they go live.' },
    { q:'Will I have to replace my current tools?', status:'verified', keys:['tools','replace','crm','existing','current','salesforce','website','switch','integrate','connect'],
      a:'Usually not. We connect the website, CRM and email you already use, and recommend a change only when a tool holds your team back.' },
    { q:'What happens after launch?', status:'verified', keys:['after','launch','support','monthly','report','maintain','ongoing','manage'],
      a:'We monitor and improve your campaigns and systems every month, and send you a plain-language report.' },
    { q:'Where are you located?', status:'verified', keys:['where','located','location','office','mississauga','ontario','canada','address','local'],
      a:'Our office is in Mississauga, Ontario. We work with businesses across Canada.' }
  ];
  function renderFaq() {
    if ($('faqList')) $('faqList').innerHTML = FAQ.filter(show).map(f => `<details class="hx-faq-item${f.status === 'verified' ? '' : ' pending-card'}"><summary><h3>${esc(f.q)}</h3><span class="hx-plus" aria-hidden="true"></span></summary><p>${f.status === 'verified' ? '' : '<b class="pending-flag">Preview only. </b>'}${esc(f.a)}</p></details>`).join('');
    renderBotChips();
  }

  /* ---------- Demo assistant (scripted, answers only from the live FAQ) ---------- */
  const botLog = $('botLog'), botForm = $('botForm'), botInput = $('botInput'), botChips = $('botChips');
  const CHIPS = ['How much does it cost?', 'How soon will I see results?', 'Are there long contracts?', 'How do we get started?'];
  function renderBotChips() {
    if (!botChips) return;
    const live = FAQ.filter(f => f.status === 'verified').map(f => f.q);
    botChips.innerHTML = CHIPS.filter(q => live.includes(q)).map(q => `<button type="button" class="bot-chip">${esc(q)}</button>`).join('');
  }
  const words = s => s.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
  function botAnswer(text) {
    const pool = FAQ.filter(f => f.status === 'verified');
    const exact = pool.find(f => f.q.toLowerCase() === text.trim().toLowerCase());
    if (exact) return exact.a;
    const w = words(text);
    /* Topics with no approved answer yet go straight to the team, so the demo never guesses. */
    const held = FAQ.filter(f => f.status !== 'verified').find(f => f.keys.some(k => w.includes(k)));
    if (held) return 'Good question. Our team will walk you through that on the free audit call. Call 438-855-4446 or book below.';
    let best = null, score = 0;
    pool.forEach(f => { const n = f.keys.filter(k => w.includes(k)).length; if (n > score) { score = n; best = f; } });
    if (best && score > 0) return best.a;
    return 'I can answer questions about our services, pricing, timelines and how we start. For anything else, call 438-855-4446 and you will reach our team.';
  }
  const botAdd = (text, who) => { const li = document.createElement('li'); li.className = 'bot-msg' + (who === 'me' ? ' me' : ''); li.textContent = text; botLog.appendChild(li); botLog.scrollTop = botLog.scrollHeight; return li; };
  let botBusy = false;
  function botAsk(text) {
    text = String(text || '').trim().slice(0, 200);
    if (!text || botBusy) return;
    botBusy = true;
    botAdd(text, 'me');
    const typing = botAdd('Typing…'); typing.classList.add('typing'); typing.setAttribute('aria-hidden', 'true');
    setTimeout(() => { typing.remove(); botAdd(botAnswer(text)); botBusy = false; }, reduce.matches ? 0 : 550);
  }
  if (botForm) {
    botForm.addEventListener('submit', e => { e.preventDefault(); botAsk(botInput.value); botInput.value = ''; });
    botChips.addEventListener('click', e => { const b = e.target.closest('.bot-chip'); if (b) botAsk(b.textContent); });
  }

  /* ---------- Calculator: staff cost ---------- */
  const money = n => '$' + Math.round(n).toLocaleString('en-CA');
  function calcMoney() {
    const h = $('leadRange').value * $('minuteRange').value / 60, rate = +$('rateRange').value;
    $('rateVal').value = '$' + rate;
    $('moneyMonth').textContent = money(h * rate);
    $('moneyYear').textContent = money(h * rate * 12);
  }
  if ($('leadRange')) {
  ['leadRange', 'minuteRange', 'rateRange'].forEach(id => $(id).addEventListener('input', calcMoney));
  calcMoney();
  }

  /* ---------- Quote form ---------- */
  /* Endpoint, consent and lead tracking live in site.js (shared with the Contact page form). */
  const qf = $('quoteForm');
  const Q_RULES = {
    name: v => v.trim().length < 2 ? 'Enter your full name.' : (/[<>{}]/.test(v) ? 'Remove the < > { } characters.' : ''),
    business: v => v.trim().length < 2 ? 'Enter your business name.' : (/[<>{}]/.test(v) ? 'Remove the < > { } characters.' : ''),
    email: v => /^[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}$/i.test(v.trim()) ? '' : 'Enter a valid email address, like name@company.ca.',
    phone: v => {
      if (/[a-z]/i.test(v)) return 'Use digits only.';
      let d = v.replace(/\D/g, '');
      if (d.length === 11 && d[0] === '1') d = d.slice(1);
      return d.length >= 10 && d.length <= 15 ? '' : 'Enter a 10-digit phone number.';
    },
    goal: v => v ? '' : 'Choose what you need most.'
  };
  if (qf) {
  const qReq = [...qf.querySelectorAll('[required]')];
  const qValidate = el => {
    const m = Q_RULES[el.name] ? Q_RULES[el.name](el.value) : '';
    el.setAttribute('aria-invalid', m ? 'true' : 'false');
    $(el.getAttribute('aria-describedby')).textContent = m;
    return !m;
  };
  qReq.forEach(el => {
    el.addEventListener('blur', () => { if (el.value) qValidate(el); });
    el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') qValidate(el); });
    el.addEventListener('change', () => { if (el.tagName === 'SELECT') qValidate(el); });
  });
  qf.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = qf.querySelector('[type=submit]'), status = $('quoteStatus');
    if (btn.disabled) return;
    if (!qReq.map(qValidate).every(Boolean)) { qf.querySelector('[aria-invalid=true]').focus(); return; }
    if (qf.website.value) return;
    btn.disabled = true; btn.textContent = 'Sending...'; status.textContent = '';
    const data = Object.fromEntries(new FormData(qf));
    const lines = ['Name: ' + data.name, 'Business: ' + data.business, 'Email: ' + data.email, 'Phone: ' + data.phone, 'Needs: ' + data.goal, 'Notes: ' + (data.message || '')];
    const res = await sendLead('home-quote', data, lines);
    if (res === 'error') {
      btn.disabled = false; btn.textContent = 'Get My Free Growth Audit';
      status.textContent = 'We could not send your request. Please try again, or call (438) 855-4446.';
      return;
    }
    qf.hidden = true;
    $('quoteOkText').textContent = LEAD_COPY.quote[res];
    const ok = $('quoteOk'); ok.hidden = false; ok.focus();
  });
  }

  /* ---------- In-page jumps (home only) ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-jump]');
    if (!a) return;
    const t = $(a.dataset.jump);
    if (!t || !t.closest('[data-page].active')) return;
    e.preventDefault();
    setDrawer(false);
    t.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
    const first = t.querySelector('input:not([tabindex="-1"]),select,textarea');
    if (first && qf && !qf.hidden) setTimeout(() => first.focus({ preventScroll: true }), reduce.matches ? 0 : 600);
  });

  /* ---------- 2-minute self-check: 5 questions, instant score, feeds the audit form ---------- */
  const SA = [
    { q:'How fast does a new enquiry get a reply?', o:[['Within minutes, automatically',20],['The same day, when someone sees it',10],['The next day or later',0]],
      tip:'Reply to every enquiry within minutes with an automatic text and email.' },
    { q:'What happens when a lead does not respond?', o:[['Automatic follow-ups run until they book or say no',20],['We follow up when we remember',10],['Usually nothing',0]],
      tip:'Set up follow-up sequences that stop as soon as a lead books.' },
    { q:'Where do your leads and clients live?', o:[['In one CRM the whole team uses',20],['Spreadsheets and inboxes',10],['Mostly in people’s heads',0]],
      tip:'Move leads into one CRM so nothing slips between staff.' },
    { q:'Do you know which ads or channels bring paying clients?', o:[['Yes, it is tracked to each source',20],['Roughly',10],['No',0]],
      tip:'Track every lead to its ad or channel so budget goes where clients come from.' },
    { q:'How much of your team’s week goes to repetitive admin?', o:[['Under 2 hours',20],['2 to 10 hours',10],['More than 10 hours',0]],
      tip:'Automate the repeat tasks first: reminders, data entry and status updates.' }
  ];
  const saAns = new Array(SA.length).fill(null);
  let saI = 0;
  function saRender() {
    const s = SA[saI];
    $('saStep').textContent = `Question ${saI + 1} of ${SA.length}`;
    $('saBar').style.width = (saI / SA.length * 100) + '%';
    if ($('saQuestions')) $('saQuestions').innerHTML = `<fieldset class="sa-q"><legend>${esc(s.q)}</legend>${s.o.map(([t, v], k) =>
      `<label class="sa-opt"><input type="radio" name="sa${saI}" value="${k}"${saAns[saI] === k ? ' checked' : ''}><span>${esc(t)}</span></label>`).join('')}</fieldset>`;
    $('saBack').hidden = saI === 0;
    $('saNext').disabled = saAns[saI] === null;
    $('saNext').textContent = saI === SA.length - 1 ? 'See my score' : 'Next';
  }
  if ($('saForm')) {
  $('saQuestions').addEventListener('change', e => { if (e.target.name === 'sa' + saI) { saAns[saI] = +e.target.value; $('saNext').disabled = false; } });
  $('saBack').addEventListener('click', () => { if (saI > 0) { saI--; saRender(); $('saQuestions').querySelector('input').focus(); } });
  $('saForm').addEventListener('submit', e => {
    e.preventDefault();
    if (saAns[saI] === null) return;
    if (saI < SA.length - 1) { saI++; saRender(); $('saQuestions').querySelector('input').focus(); return; }
    saShow();
  });
  function saShow() {
    const score = SA.reduce((t, s, i) => t + s.o[saAns[i]][1], 0);
    const weak = SA.filter((s, i) => s.o[saAns[i]][1] < 20);
    const band = score >= 80 ? ['Strong foundation', 'Your basics are in place. The next gains come from fine-tuning and scaling what already works.']
      : score >= 40 ? ['Room to grow', 'Some leads are likely slipping through. A few targeted fixes would make a visible difference.']
      : ['Big quick wins available', 'Leads and staff time are likely being lost every week. The good news: these are the fastest problems to fix.'];
    $('saForm').hidden = true;
    $('saBar').style.width = '100%';
    $('saScore').textContent = score;
    $('saBand').textContent = band[0];
    $('saSummary').textContent = band[1];
    if ($('saTips')) $('saTips').innerHTML = (weak.length ? weak : [{ tip:'Ask us where your next 10 percent of growth could come from.' }]).slice(0, 3).map(s => `<li>${esc(s.tip)}</li>`).join('');
    const r = $('saResult'); r.hidden = false; r.focus();
    const msg = $('q-msg');
    if (msg && !msg.value) msg.value = `Self-check score: ${score}/100. Areas to improve: ${weak.map(s => s.q).join(' / ') || 'none flagged'}`;
    track('self_audit_complete', { score });
  }
  $('saRedo').addEventListener('click', () => { saAns.fill(null); saI = 0; $('saResult').hidden = true; $('saForm').hidden = false; saRender(); $('saQuestions').querySelector('input').focus(); });
  $('saCta').dataset.jump = 'quote';
  saRender();
  }
  /* ================= Marketing page (runs once; animations only while the page is open and on screen) ================= */
  (function marketingPage() {
    const page = document.querySelector('[data-page="marketing"]');
    if (!page) return;
    document.documentElement.classList.add('mk-js');
    const RM = reduce.matches;
    const isOpen = () => page.classList.contains('active');
    const q = s => page.querySelector(s);
    const qa = s => [...page.querySelectorAll(s)];

    /* Sticky offset follows the real header height */
    const hdr = document.querySelector('.site-header');
    const setTop = () => page.style.setProperty('--mk-top', (hdr ? hdr.offsetHeight : 76) + 'px');
    setTop(); addEventListener('resize', setTop);

    /* Scroll reveals (content is visible without JS; this only adds motion) */
    const typed = q('#mkTyped');
    function onReveal(el) {
      if (typed && el.contains(typed) && !RM) {
        const full = typed.dataset.text; let i = 0; typed.textContent = '';
        const step = () => { typed.textContent = full.slice(0, ++i); if (i < full.length) setTimeout(step, 55); };
        setTimeout(step, 250);
      }
    }
    const rvs = qa('.mk-rv');
    if (RM || !('IntersectionObserver' in window)) rvs.forEach(e => e.classList.add('mk-in'));
    else {
      const ro = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('mk-in'); ro.unobserve(e.target); onReveal(e.target); }
      }), { threshold: 0.18 });
      rvs.forEach(e => ro.observe(e));
    }

    /* ---------- Growth engine ---------- */
    const engine = q('#mkEngine');
    const chans = qa('#mkChannels li'), sigs = qa('.mk-merge-sig path'), nodes = qa('#mkChain .mk-node'), wires = qa('#mkChain .mk-wire');
    const bar = q('#mkProgress'), status = q('#mkStatus'), pauseBtn = q('#mkPause'), replayBtn = q('#mkReplay');
    const CH_MSG = ['A Meta ad gets a click', 'A Google search ad gets a click', 'A local search finds your page', 'A social post sends a visitor'];
    const STEP_MSG = ['', 'Visitor lands on a page built for the offer', 'Enquiry captured and qualified', 'Cost per lead tracked to the channel', 'Saved to the CRM and followed up'];
    let ch = 0, step = -1, timer = null, userPaused = RM, onScreen = false;
    function paint() {
      chans.forEach((c, i) => c.classList.toggle('is-active', step >= 0 && i === ch));
      sigs.forEach((p, i) => p.classList.toggle('is-on', step >= 0 && i === ch));
      nodes.forEach((n, i) => { n.classList.toggle('is-active', step === i + 1 && i < 3); n.classList.toggle('is-done', step >= i + 1 && (i < 3 ? step > i + 1 : true)); });
      wires.forEach((w, i) => w.classList.toggle('is-on', step >= i + 2));
      bar.style.width = Math.max(0, step) / 4 * 100 + '%';
      status.textContent = step < 0 ? 'Illustrative marketing workflow' : step === 0 ? CH_MSG[ch] : STEP_MSG[step];
      engine.dataset.step = step; engine.dataset.ch = ch;
    }
    const shouldRun = () => !userPaused && onScreen && isOpen() && !document.hidden;
    function tick() {
      clearTimeout(timer);
      if (!shouldRun()) { engine.dataset.running = 'false'; return; }
      engine.dataset.running = 'true';
      if (step >= 4) { timer = setTimeout(() => { ch = (ch + 1) % 4; step = -1; paint(); timer = setTimeout(() => { step = 0; paint(); tick(); }, 350); }, 1800); return; }
      timer = setTimeout(() => { step++; paint(); tick(); }, step < 0 ? 300 : 750);
    }
    function sync() { if (shouldRun()) { if (engine.dataset.running !== 'true') tick(); } else { clearTimeout(timer); engine.dataset.running = 'false'; } }
    function setPaused(v) { userPaused = v; pauseBtn.setAttribute('aria-pressed', String(v)); pauseBtn.textContent = v ? 'Play' : 'Pause'; sync(); }
    pauseBtn.addEventListener('click', () => setPaused(!userPaused));
    replayBtn.addEventListener('click', () => { clearTimeout(timer); engine.dataset.running = 'false'; ch = 0; step = -1; paint(); setPaused(false); });
    if (RM) { ch = 0; step = 4; paint(); setPaused(true); } else paint();
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { onScreen = es[0].isIntersecting; sync(); }, { threshold: 0.25 }).observe(engine);
    else { onScreen = true; sync(); }
    document.addEventListener('visibilitychange', sync);
    addEventListener('hashchange', () => requestAnimationFrame(() => { setTop(); sync(); }));

    /* ---------- Sticky service navigation ---------- */
    const links = qa('.mk-subnav a'), list = q('.mk-subnav ul');
    const setActive = id => links.forEach(a => {
      const on = a.dataset.mkTarget === id;
      if (on) { a.setAttribute('aria-current', 'true'); const x = a.offsetLeft - 16; if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: x, behavior: RM ? 'auto' : 'smooth' }); }
      else a.removeAttribute('aria-current');
    });
    links.forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      const sec = document.getElementById(a.dataset.mkTarget);
      if (!sec) return;
      sec.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
      const h = sec.querySelector('h2'); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
      setActive(sec.id);
    }));
    if ('IntersectionObserver' in window) {
      const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
      qa('.mk-svc').forEach(s => so.observe(s));
    }

    /* ---------- 01 Ads: Meta / Google toggle ---------- */
    const adBtns = qa('.mk-ads [data-ad]');
    adBtns.forEach(b => b.addEventListener('click', () => {
      adBtns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      q('#mkAdMeta').classList.toggle('is-on', b.dataset.ad === 'meta');
      q('#mkAdGoogle').classList.toggle('is-on', b.dataset.ad === 'google');
    }));

    /* ---------- 03 Social: carousel (manual only, no auto-rotation) ---------- */
    const slides = qa('#mkSlides .mk-slide'), dots = q('#mkDots');
    let si = 0;
    dots.innerHTML = slides.map(s => `<button type="button" aria-label="Show ${esc(s.querySelector('.mk-slide-cap').textContent)}" aria-controls="mkSlides"></button>`).join('');
    const dotBtns = [...dots.children];
    function show(i) {
      si = (i + slides.length) % slides.length;
      slides.forEach((s, k) => { s.classList.toggle('is-on', k === si); s.setAttribute('aria-hidden', String(k !== si)); });
      dotBtns.forEach((d, k) => d.setAttribute('aria-current', String(k === si)));
    }
    q('#mkPrev').addEventListener('click', () => show(si - 1));
    q('#mkNext').addEventListener('click', () => show(si + 1));
    dotBtns.forEach((d, k) => d.addEventListener('click', () => show(k)));
    show(0);

    /* ---------- 04 Websites: desktop / mobile toggle ---------- */
    const viewBtns = qa('.mk-web [data-view]'), browser = q('#mkBrowser');
    viewBtns.forEach(b => b.addEventListener('click', () => {
      viewBtns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      browser.dataset.view = b.dataset.view;
    }));
  })();

  /* ================= Automation page (runs once; demos only run while the page is open, on screen and the tab is visible) ================= */
  (function automationPage() {
    const page = document.querySelector('[data-page="automation"]');
    if (!page) return;
    document.documentElement.classList.add('au-js');
    const RM = reduce.matches;
    const isOpen = () => page.classList.contains('active');
    const q = s => page.querySelector(s);
    const qa = s => [...page.querySelectorAll(s)];
    const hasIO = 'IntersectionObserver' in window;

    /* Sticky offset follows the real header height */
    const hdr = document.querySelector('.site-header');
    const setTop = () => page.style.setProperty('--au-top', (hdr ? hdr.offsetHeight : 76) + 'px');
    setTop(); addEventListener('resize', setTop);

    /* Generic step runner: pauses off screen, on other pages and in hidden tabs, resumes where it stopped */
    const runners = [];
    function runner(el, total, ms, paint, opts) {
      opts = opts || {};
      let s = opts.initial != null ? opts.initial : total, t = null, onScreen = !hasIO, playing = false, autoDone = false;
      const ok = () => onScreen && isOpen() && !document.hidden;
      const setRun = v => { el.dataset.running = String(v); };
      function next() {
        clearTimeout(t);
        if (!playing || !ok()) { setRun(false); return; }
        setRun(true);
        t = setTimeout(() => {
          s++; paint(s);
          if (s >= total) { playing = false; setRun(false); if (opts.done) opts.done(); }
          else next();
        }, ms);
      }
      const r = {
        start() { if (RM) { r.finish(); return; } s = 0; paint(0); playing = true; if (opts.begin) opts.begin(); next(); },
        finish() { playing = false; clearTimeout(t); setRun(false); s = total; paint(total); if (opts.done) opts.done(); },
        sync() { if (playing) next(); else { clearTimeout(t); setRun(false); } },
        get playing() { return playing; }
      };
      el.dataset.running = 'false';
      paint(s);
      if (hasIO) new IntersectionObserver(es => {
        onScreen = es[0].isIntersecting;
        if (onScreen && opts.auto && !autoDone && isOpen()) { autoDone = true; if (!RM) r.start(); }
        r.sync();
      }, { threshold: 0.3 }).observe(el);
      runners.push(r);
      return r;
    }

    /* Scroll reveals (content is visible without JS; this only adds motion) */
    const rvs = qa('.au-rv');
    if (RM || !hasIO) rvs.forEach(e => e.classList.add('au-in'));
    else {
      const ro = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('au-in'); ro.unobserve(e.target); }
      }), { threshold: 0.15 });
      rvs.forEach(e => ro.observe(e));
    }

    /* ---------- Hero ecosystem ---------- */
    const eco = q('#auEco'), grid = q('#auEcoGrid'), svg = q('#auWires');
    const gBase = svg.querySelector('.au-wires-base'), gSig = svg.querySelector('.au-wires-sig');
    const ins = qa('.au-ins li'), outs = qa('.au-outs li'), core = q('#auCore'), coreSteps = qa('.au-core-steps li');
    const ecoBar = q('#auEcoBar'), ecoStatus = q('#auEcoStatus'), ecoPause = q('#auEcoPause'), ecoReplay = q('#auEcoReplay');
    const NS = 'http://www.w3.org/2000/svg';
    let inSig = [], outSig = [];
    function drawWires() {
      if (getComputedStyle(svg).display === 'none') return;
      const G = grid.getBoundingClientRect();
      if (!G.width) return;
      const C = core.getBoundingClientRect();
      const cy = C.top + C.height / 2 - G.top, cl = C.left - G.left, cr = C.right - G.left;
      const curve = (x1, y1, x2, y2) => { const dx = (x2 - x1) / 2; return `M${x1.toFixed(1)} ${y1.toFixed(1)}C${(x1 + dx).toFixed(1)} ${y1.toFixed(1)} ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`; };
      const dIn = ins.map((li, i) => { const r = li.getBoundingClientRect(); return curve(r.right - G.left, r.top + r.height / 2 - G.top, cl, cy + (i - 1.5) * 9); });
      const dOut = outs.map((li, i) => { const r = li.getBoundingClientRect(); return curve(cr, cy + (i - 1.5) * 9, r.left - G.left, r.top + r.height / 2 - G.top); });
      svg.setAttribute('viewBox', `0 0 ${G.width.toFixed(0)} ${G.height.toFixed(0)}`);
      const mk = d => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); return p; };
      gBase.replaceChildren(...dIn.concat(dOut).map(mk));
      const sig = d => { const p = mk(d); p.setAttribute('pathLength', '100'); return p; };
      inSig = dIn.map(sig); outSig = dOut.map(sig);
      gSig.replaceChildren(...inSig, ...outSig);
      paintEco();
    }
    const IN_MSG = ['New website enquiry received', 'New Meta Ads lead received', 'New email received', 'New calendar request received'];
    const STEP_MSG = ['', 'Capture: contact details saved', 'Process: lead checked and sorted', 'Trigger: the right workflow starts', 'Execute: actions run in order', 'CRM updated', 'Email or SMS response sent', 'Follow-up task created', 'Appointment connected'];
    let src = 0, step = -1, ecoTimer = null, userPaused = RM, ecoOn = !hasIO;
    function paintEco() {
      ins.forEach((li, i) => li.classList.toggle('is-active', step >= 0 && i === src));
      inSig.forEach((p, i) => p.classList.toggle('is-on', step >= 0 && i === src));
      coreSteps.forEach((li, k) => li.classList.toggle('is-on', step >= k + 1));
      core.classList.toggle('is-busy', step >= 1 && step <= 4);
      outs.forEach((li, k) => li.classList.toggle('is-done', step >= k + 5));
      outSig.forEach((p, k) => p.classList.toggle('is-on', step >= k + 5));
      ecoBar.style.width = (step + 1) / 9 * 100 + '%';
      ecoStatus.textContent = step < 0 ? 'Illustrative automation workflow' : step === 0 ? IN_MSG[src] : STEP_MSG[step];
      eco.dataset.step = step; eco.dataset.input = src;
    }
    const ecoShouldRun = () => !userPaused && ecoOn && isOpen() && !document.hidden;
    function ecoTick() {
      clearTimeout(ecoTimer);
      if (!ecoShouldRun()) { eco.dataset.running = 'false'; return; }
      eco.dataset.running = 'true';
      if (step >= 8) {
        ecoTimer = setTimeout(() => { src = (src + 1) % 4; step = -1; paintEco(); ecoTimer = setTimeout(() => { step = 0; paintEco(); ecoTick(); }, 400); }, 1600);
        return;
      }
      ecoTimer = setTimeout(() => { step++; paintEco(); ecoTick(); }, step < 0 ? 300 : 620);
    }
    function ecoSync() { if (ecoShouldRun()) { if (eco.dataset.running !== 'true') ecoTick(); } else { clearTimeout(ecoTimer); eco.dataset.running = 'false'; } }
    function ecoSetPaused(v) { userPaused = v; ecoPause.setAttribute('aria-pressed', String(v)); ecoPause.textContent = v ? 'Play' : 'Pause'; ecoSync(); }
    ecoPause.addEventListener('click', () => ecoSetPaused(!userPaused));
    ecoReplay.addEventListener('click', () => {
      clearTimeout(ecoTimer); eco.dataset.running = 'false'; src = 0;
      if (RM) { step = 8; paintEco(); return; }
      step = -1; paintEco(); ecoSetPaused(false);
    });
    if (RM) { step = 8; ecoSetPaused(true); }
    eco.dataset.running = 'false';
    paintEco();
    if (hasIO) new IntersectionObserver(es => { ecoOn = es[0].isIntersecting; ecoSync(); }, { threshold: 0.25 }).observe(eco);
    if ('ResizeObserver' in window) new ResizeObserver(() => drawWires()).observe(grid);

    /* ---------- Sticky service navigation ---------- */
    const links = qa('.au-subnav a'), list = q('.au-subnav ul');
    const setActive = id => links.forEach(a => {
      const on = a.dataset.auTarget === id;
      if (on) {
        if (a.getAttribute('aria-current') !== 'true' && list.scrollWidth > list.clientWidth) list.scrollTo({ left: a.offsetLeft - 16, behavior: RM ? 'auto' : 'smooth' });
        a.setAttribute('aria-current', 'true');
      } else a.removeAttribute('aria-current');
    });
    links.forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      const sec = document.getElementById(a.dataset.auTarget);
      if (!sec) return;
      sec.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
      const h = sec.querySelector('h2'); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
      setActive(a.dataset.auTarget);
    }));
    if (hasIO) {
      const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && isOpen()) setActive(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
      links.forEach(a => { const s = document.getElementById(a.dataset.auTarget); if (s) so.observe(s); });
    }

    /* ---------- 01 Lead journey ---------- */
    const lead = q('#auLead'), leadSteps = qa('#auLeadSteps li'), leadArts = qa('#auLead [data-from]'), leadBar = q('#auLeadBar'), leadRun = q('#auLeadRun');
    const seqFirst = q('#auLead .au-seq li');
    function paintLead(n) {
      leadSteps.forEach((li, i) => { li.classList.toggle('is-done', i < n); li.classList.toggle('is-now', i === n - 1 && n < 7); });
      leadArts.forEach(a => a.classList.toggle('is-on', n >= +a.dataset.from));
      seqFirst.classList.toggle('done', n >= 5);
      lead.classList.toggle('is-booked', n >= 7);
      leadBar.style.width = n / 7 * 100 + '%';
      lead.dataset.step = n;
    }
    const leadR = runner(lead, 7, 900, paintLead, {
      auto: true,
      begin: () => { leadRun.disabled = true; },
      done: () => { leadRun.disabled = false; }
    });
    leadRun.addEventListener('click', () => leadR.start());

    /* ---------- 02 AI assistant (scripted demo, no live model) ---------- */
    const log = q('#auChatLog'), chips = qa('#auChips button'), chatReset = q('#auChatReset');
    const firstBubble = log.innerHTML;
    const ANSWERS = {
      services: { q: 'What services do you offer?', a: ['We offer free consultations, full-service packages and ongoing support plans.', 'Tell me what you need and I can point you to the right one.'] },
      book: { q: 'Can I book a consultation?', a: ['Yes. I just need a few details to hold a time for you.'], capture: true },
      automate: { q: 'How can I automate my business?', a: ['That depends on the tools you use today, so a team member should answer this one.'], hand: true }
    };
    let queue = [], qTimer = null;
    function play(actions) { queue = actions.slice(); stepQueue(); }
    function stepQueue() {
      clearTimeout(qTimer);
      if (!queue.length) return;
      const a = queue[0];
      qTimer = setTimeout(() => { queue.shift(); a.fn(); stepQueue(); }, RM ? 0 : a.ms);
    }
    function flushChat() { clearTimeout(qTimer); while (queue.length) queue.shift().fn(); }
    const add = (html, cls) => { const li = document.createElement('li'); li.className = cls; li.innerHTML = html; log.appendChild(li); log.scrollTop = log.scrollHeight; return li; };
    function ask(key) {
      const d = ANSWERS[key];
      chips.forEach(b => { b.disabled = true; });
      add(esc(d.q), 'au-bub me');
      let typing = null;
      const acts = [{ ms: 250, fn: () => { typing = add('<i></i><i></i><i></i>', 'au-bub typing'); typing.setAttribute('aria-label', 'Assistant is typing'); } }];
      d.a.forEach((t, i) => {
        acts.push({ ms: i ? 700 : 900, fn: () => { if (typing) { typing.remove(); typing = null; } add(esc(t), 'au-bub'); } });
      });
      if (d.capture) {
        acts.push({ ms: 600, fn: () => add('<b>Lead details captured</b><span>Name <em>Jordan Lee</em></span><span>Email <em>jordan@example.com</em></span><span>Preferred time <em>Thu, 10:30 AM</em></span><span class="au-badge">Saved to CRM</span>', 'au-capture') });
        acts.push({ ms: 600, fn: () => add('Booking link sent', 'au-book') });
      }
      if (d.hand) {
        acts.push({ ms: 600, fn: () => add('<span aria-hidden="true">→</span>Handed over to the team with the chat history', 'au-hand') });
      }
      acts.push({ ms: 50, fn: () => { chips.forEach(b => { b.disabled = b.dataset.used === '1'; }); } });
      play(acts);
    }
    chips.forEach(b => b.addEventListener('click', () => { if (b.disabled) return; b.dataset.used = '1'; ask(b.dataset.q); }));
    chatReset.addEventListener('click', () => {
      clearTimeout(qTimer); queue = [];
      log.innerHTML = firstBubble;
      chips.forEach(b => { b.disabled = false; delete b.dataset.used; });
    });

    /* ---------- 03 CRM pipeline ---------- */
    const pipe = q('#auPipe'), cols = qa('#auBoard .au-colm'), deal = q('#auDeal'), pipeNow = q('#auPipeNow'), feed = q('#auFeed'), pipeRun = q('#auPipeRun');
    const STAGES = ['New Lead', 'Contacted', 'Qualified', 'Appointment Booked'];
    const STAGE_AT = [0, 0, 1, 1, 2, 3];
    const FEED = ['Contact created', 'Follow-up task created', 'Reminder set for the lead owner', 'Team notified', 'Appointment recorded'];
    let shownFeed = 0, curStage = -1;
    function moveDeal(stage, animate) {
      const col = cols[stage];
      const first = deal.getBoundingClientRect();
      col.insertBefore(deal, col.children[1] || null);
      if (!animate || RM || !first.width) return;
      const last = deal.getBoundingClientRect();
      const dx = first.left - last.left, dy = first.top - last.top;
      if (!dx && !dy) return;
      deal.style.transition = 'none';
      deal.style.transform = `translate(${dx}px,${dy}px)`;
      deal.getBoundingClientRect();
      deal.style.transition = 'transform .6s cubic-bezier(.16,1,.3,1)';
      deal.style.transform = '';
    }
    function paintPipe(n) {
      const st = STAGE_AT[n];
      if (st !== curStage) { moveDeal(st, curStage >= 0 && n > 0); curStage = st; }
      cols.forEach((c, i) => c.classList.toggle('is-on', i === st));
      pipeNow.textContent = 'Stage: ' + STAGES[st];
      if (n < shownFeed) { feed.replaceChildren(); shownFeed = 0; }
      while (shownFeed < n) {
        const li = document.createElement('li');
        li.innerHTML = esc(FEED[shownFeed]) + '<small>Automatic</small>';
        feed.appendChild(li); shownFeed++;
      }
      pipe.dataset.step = n;
    }
    const pipeR = runner(pipe, 5, 1300, paintPipe, {
      auto: true,
      begin: () => { pipeRun.disabled = true; },
      done: () => { pipeRun.disabled = false; }
    });
    pipeRun.addEventListener('click', () => pipeR.start());

    /* ---------- 04 Reporting dashboard (illustrative numbers) ---------- */
    const DATA = {
      7: { k: [49, 14, 31, 1520], src: [45, 26, 19, 10], leads: [5, 8, 6, 9, 7, 8, 6], book: [1, 2, 2, 3, 2, 3, 1], label: 'Daily trend' },
      30: { k: [212, 61, 29, 6150], src: [42, 28, 20, 10], leads: [44, 52, 49, 67], book: [12, 15, 14, 20], label: 'Weekly trend' },
      90: { k: [618, 171, 27, 16700], src: [40, 30, 21, 9], leads: [38, 41, 44, 40, 47, 45, 50, 48, 52, 49, 53, 55, 56], book: [10, 11, 12, 11, 13, 12, 14, 13, 15, 13, 15, 16, 16], label: 'Weekly trend' }
    };
    const SRC = ['Meta Ads', 'Google Ads', 'Organic search', 'Referral'];
    const dash = q('#auDash'), kpis = [0, 1, 2, 3].map(i => q('#auK' + i)), bars = q('#auBars'), line = q('#auLine');
    const srcRows = qa('#auSrc li'), rangeBtns = qa('.au-range button'), trendH = q('.au-dash .au-panel-h');
    const email = q('#auEmail'), emailLines = q('#auEmailLines'), reportRun = q('#auReportRun');
    const money = n => '$' + n.toLocaleString('en-CA');
    const fmtK = (i, n) => (i >= 2 ? money(n) : n.toLocaleString('en-CA'));
    let range = 30, countRaf = 0;
    function chart(d, animate) {
      const n = d.leads.length, slot = 320 / n, max = Math.max(...d.leads) * 1.12;
      const y = v => 112 - v / max * 100;
      const bw = Math.min(26, slot * 0.42);
      bars.replaceChildren(...d.book.map((v, i) => {
        const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        const h = v / max * 100;
        r.setAttribute('x', (slot * (i + 0.5) - bw / 2).toFixed(1)); r.setAttribute('y', (112 - h).toFixed(1));
        r.setAttribute('width', bw.toFixed(1)); r.setAttribute('height', h.toFixed(1)); r.setAttribute('rx', '2');
        if (animate) r.style.transform = 'scaleY(0)';
        return r;
      }));
      line.setAttribute('d', d.leads.map((v, i) => (i ? 'L' : 'M') + (slot * (i + 0.5)).toFixed(1) + ' ' + y(v).toFixed(1)).join(''));
      if (animate) {
        line.classList.remove('is-draw'); line.getBoundingClientRect(); line.classList.add('is-draw');
        requestAnimationFrame(() => requestAnimationFrame(() => [...bars.children].forEach(r => { r.style.transform = ''; })));
      }
    }
    function kpiTo(d, animate) {
      cancelAnimationFrame(countRaf);
      const from = kpis.map(el => +el.textContent.replace(/[^0-9]/g, '') || 0);
      if (!animate) { kpis.forEach((el, i) => { el.textContent = fmtK(i, d.k[i]); }); return; }
      const t0 = performance.now();
      const tick = now => {
        const p = Math.min(1, (now - t0) / 600), e = 1 - Math.pow(1 - p, 3);
        kpis.forEach((el, i) => { el.textContent = fmtK(i, Math.round(from[i] + (d.k[i] - from[i]) * e)); });
        if (p < 1 && isOpen()) countRaf = requestAnimationFrame(tick);
        else kpis.forEach((el, i) => { el.textContent = fmtK(i, d.k[i]); });
      };
      countRaf = requestAnimationFrame(tick);
    }
    function render(r, animate) {
      range = r; const d = DATA[r];
      rangeBtns.forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.range === r)));
      trendH.firstChild.textContent = d.label + ' ';
      srcRows.forEach((li, i) => { li.querySelector('i').style.setProperty('--w', d.src[i] + '%'); li.querySelector('b').textContent = d.src[i] + '%'; });
      kpiTo(d, animate && !RM);
      chart(d, animate && !RM);
      dash.dataset.range = r;
      if (!email.hidden) writeEmail();
    }
    function writeEmail() {
      const d = DATA[range];
      const lines = [
        `${d.k[0].toLocaleString('en-CA')} new leads in the last ${range} days`,
        `${d.k[1].toLocaleString('en-CA')} bookings from those leads`,
        `Top source: ${SRC[0]} (${d.src[0]}%)`,
        `Cost per lead: ${money(d.k[2])}`,
        `Ad spend: ${money(d.k[3])}`
      ];
      emailLines.innerHTML = lines.map((t, i) => `<li style="animation-delay:${i * 100}ms">${esc(t)}</li>`).join('');
    }
    rangeBtns.forEach(b => b.addEventListener('click', () => { if (+b.dataset.range !== range) render(+b.dataset.range, true); }));
    reportRun.addEventListener('click', () => {
      email.hidden = false; writeEmail();
      reportRun.textContent = 'Regenerate report';
    });
    render(30, false);
    let dashDrawn = false;
    if (hasIO && !RM) new IntersectionObserver((es, o) => {
      if (es[0].isIntersecting && isOpen() && !dashDrawn) { dashDrawn = true; chart(DATA[range], true); o.disconnect(); }
    }, { threshold: 0.3 }).observe(dash);

    /* ---------- Before and after ---------- */
    const flows = q('#auFlows'), manLis = qa('#auMan li'), autoLis = qa('#auAuto li'), baRun = q('#auBaRun'), baReplay = q('#auBaReplay');
    function paintBa(t) {
      const done = t >= 25;
      const aSeen = done ? 5 : Math.min(5, Math.ceil(t / 2)), mSeen = done ? 5 : Math.min(5, Math.ceil(t / 5));
      autoLis.forEach((li, i) => { li.classList.toggle('is-seen', i < aSeen); li.classList.toggle('is-now', !done && i === aSeen - 1 && aSeen < 5); });
      manLis.forEach((li, i) => { li.classList.toggle('is-seen', i < mSeen); li.classList.toggle('is-now', !done && i === mSeen - 1); });
      flows.dataset.step = t;
    }
    const baR = runner(flows, 25, 300, paintBa, {
      begin: () => { flows.classList.add('is-run'); baRun.disabled = true; },
      done: () => { flows.classList.remove('is-run'); baRun.disabled = false; }
    });
    baRun.addEventListener('click', () => { if (!baR.playing) baR.start(); });
    baReplay.addEventListener('click', () => baR.start());

    /* ---------- Page lifecycle: stop everything when leaving, resume on return ---------- */
    function syncAll() {
      if (!isOpen() || document.hidden) flushChat();
      ecoSync(); runners.forEach(r => r.sync());
    }
    document.addEventListener('visibilitychange', syncAll);
    addEventListener('hashchange', () => requestAnimationFrame(() => { setTop(); if (isOpen()) drawWires(); syncAll(); }));
    if (isOpen()) requestAnimationFrame(drawWires);
  })();
  /* ================= Custom Software page (runs once; the hero loop only runs while the page is open, on screen and the tab is visible) ================= */
  (function softwarePage() {
    const page = document.querySelector('[data-page="software"]');
    if (!page) return;
    document.documentElement.classList.add('sw-js');
    const RM = reduce.matches;
    const isOpen = () => page.classList.contains('active');
    const q = s => page.querySelector(s);
    const qa = s => [...page.querySelectorAll(s)];
    const hasIO = 'IntersectionObserver' in window;
    const money = n => '$' + Math.round(n).toLocaleString('en-CA');

    /* Smooth number change (skipped under reduced motion) */
    const tweens = new Map();
    function tween(el, to, fmt, ms) {
      cancelAnimationFrame(tweens.get(el) || 0);
      const from = parseFloat(el.dataset.v != null ? el.dataset.v : el.textContent.replace(/[^0-9.]/g, '')) || 0;
      el.dataset.v = to;
      if (RM || !isOpen() || from === to) { el.textContent = fmt(to); return; }
      const t0 = performance.now();
      const step = now => {
        const p = Math.min(1, (now - t0) / (ms || 450)), e = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(from + (to - from) * e);
        if (p < 1) tweens.set(el, requestAnimationFrame(step)); else { el.textContent = fmt(to); tweens.delete(el); }
      };
      tweens.set(el, requestAnimationFrame(step));
    }
    const retrigger = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

    /* Sticky offset follows the real header height */
    const hdr = document.querySelector('.site-header');
    const setTop = () => page.style.setProperty('--sw-top', (hdr ? hdr.offsetHeight : 76) + 'px');
    setTop(); addEventListener('resize', setTop);

    /* Scroll reveals (content is visible without JS; this only adds motion) */
    const rvs = qa('.sw-rv');
    if (RM || !hasIO) rvs.forEach(e => e.classList.add('sw-in'));
    else {
      const ro = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('sw-in'); ro.unobserve(e.target); }
      }), { threshold: 0.15 });
      rvs.forEach(e => ro.observe(e));
    }

    /* ---------- Hero software ecosystem ---------- */
    const eco = q('#swEco'), stage = q('#swStage'), svg = q('#swWires'), app = q('#swApp');
    const gBase = svg.querySelector('.sw-wires-base'), gSig = svg.querySelector('.sw-wires-sig');
    const mods = qa('.sw-mod'), cards = qa('.sw-app-cards li'), sideLis = qa('.sw-app-side li');
    const appState = q('#swAppState'), appDone = q('#swAppDone'), ecoBar = q('#swEcoBar'), ecoStatus = q('#swEcoStatus');
    const ecoPause = q('#swEcoPause'), ecoReplay = q('#swEcoReplay');
    const NS = 'http://www.w3.org/2000/svg';
    let sigs = [];
    function drawWires() {
      if (getComputedStyle(svg).display === 'none') return;
      const G = stage.getBoundingClientRect();
      if (!G.width) return;
      const A = app.getBoundingClientRect(), acy = A.top + A.height / 2;
      const ds = mods.map(m => {
        const r = m.getBoundingClientRect(), left = r.right <= A.left + 1;
        const x1 = (left ? r.right : r.left) - G.left, y1 = r.top + r.height / 2 - G.top;
        const x2 = (left ? A.left : A.right) - G.left, y2 = acy + (r.top + r.height / 2 - acy) * 0.45 - G.top;
        const dx = (x2 - x1) / 2;
        return `M${x1.toFixed(1)} ${y1.toFixed(1)}C${(x1 + dx).toFixed(1)} ${y1.toFixed(1)} ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
      });
      svg.setAttribute('viewBox', `0 0 ${G.width.toFixed(0)} ${G.height.toFixed(0)}`);
      const mk = (d, sig) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); if (sig) p.setAttribute('pathLength', '100'); return p; };
      gBase.replaceChildren(...ds.map(d => mk(d)));
      sigs = ds.map(d => mk(d, true));
      gSig.replaceChildren(...sigs);
      paintEco();
    }
    const MSG = ['Client Portal module connected', 'Calculator module active', 'Internal Operations connected', 'Database connection established', 'Central dashboard updated', 'Ecosystem in sync (illustrative)'];
    let step = -1, ecoTimer = null, userPaused = RM, ecoOn = !hasIO;
    function paintEco() {
      mods.forEach((m, i) => { m.classList.toggle('is-on', step >= i); m.classList.toggle('is-now', step === i); });
      sigs.forEach((p, i) => p.classList.toggle('is-on', step >= i));
      cards.forEach((c, i) => { c.classList.toggle('is-on', step >= i); c.querySelector('b').textContent = step >= i ? 'Connected' : 'Waiting'; });
      sideLis.forEach((l, i) => l.classList.toggle('is-on', step >= 4 ? i === 0 : i === Math.max(0, step)));
      app.classList.toggle('is-synced', step >= 4);
      appDone.classList.toggle('is-on', step >= 5);
      appState.textContent = step >= 4 ? 'All modules connected' : step >= 0 ? `Connecting ${step + 1} of 4` : 'Connecting modules';
      appState.classList.toggle('is-ok', step >= 4);
      ecoBar.style.width = (step + 1) / 6 * 100 + '%';
      ecoStatus.textContent = step < 0 ? 'Illustrative software ecosystem' : MSG[step];
      eco.dataset.step = step;
    }
    const ecoShouldRun = () => !userPaused && ecoOn && isOpen() && !document.hidden;
    function ecoTick() {
      clearTimeout(ecoTimer);
      if (!ecoShouldRun()) { eco.dataset.running = 'false'; return; }
      eco.dataset.running = 'true';
      if (step >= 5) { ecoTimer = setTimeout(() => { step = -1; paintEco(); ecoTick(); }, 2200); return; }
      ecoTimer = setTimeout(() => { step++; paintEco(); ecoTick(); }, step < 0 ? 350 : 900);
    }
    function ecoSync() { if (ecoShouldRun()) { if (eco.dataset.running !== 'true') ecoTick(); } else { clearTimeout(ecoTimer); eco.dataset.running = 'false'; } }
    function ecoSetPaused(v) { userPaused = v; ecoPause.setAttribute('aria-pressed', String(v)); ecoPause.textContent = v ? 'Play' : 'Pause'; ecoSync(); }
    ecoPause.addEventListener('click', () => ecoSetPaused(!userPaused));
    ecoReplay.addEventListener('click', () => {
      clearTimeout(ecoTimer); eco.dataset.running = 'false';
      if (RM) { step = 5; paintEco(); return; }
      step = -1; paintEco(); ecoSetPaused(false);
    });
    if (RM) { step = 5; ecoSetPaused(true); }
    eco.dataset.running = 'false';
    paintEco();
    if (hasIO) new IntersectionObserver(es => { ecoOn = es[0].isIntersecting; ecoSync(); }, { threshold: 0.25 }).observe(eco);
    if ('ResizeObserver' in window) new ResizeObserver(() => drawWires()).observe(stage);

    /* ---------- Sticky service navigation ---------- */
    const links = qa('.sw-subnav a'), list = q('.sw-subnav ul');
    const setActive = id => links.forEach(a => {
      if (a.dataset.swTarget === id) {
        if (a.getAttribute('aria-current') !== 'true' && list.scrollWidth > list.clientWidth) list.scrollTo({ left: a.offsetLeft - 16, behavior: RM ? 'auto' : 'smooth' });
        a.setAttribute('aria-current', 'true');
      } else a.removeAttribute('aria-current');
    });
    links.forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      const sec = document.getElementById(a.dataset.swTarget);
      if (!sec) return;
      sec.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
      const h = sec.querySelector('h2'); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
      setActive(a.dataset.swTarget);
    }));
    if (hasIO) {
      const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && isOpen()) setActive(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
      links.forEach(a => { const s = document.getElementById(a.dataset.swTarget); if (s) so.observe(s); });
    }

    /* ---------- 01 Client portal (fictional file, illustrative stages) ---------- */
    const TL = ['Application received', 'Documents reviewed', 'Application submitted', 'Additional processing stage', 'Decision received'];
    const NOTES = ['Latest update: your application was received.', 'Latest update: your documents were reviewed by the team.', 'Status update: your application was submitted.', 'Status update: your file moved to an additional processing stage.', 'Status update: a decision was received. Your consultant will be in touch.'];
    const DOC_AT = [1, 1, 2, 3];
    const portal = q('#swPortal'), tlLis = qa('#swPTimeline li'), docLis = qa('#swPDocs li');
    const pStage = q('#swPStage'), pNext = q('#swPNext'), pPct = q('#swPPct'), pBar = q('#swPBar'), pMeter = q('#swPMeter');
    const pPill = q('#swPPill'), pNote = q('#swPNote'), pNoteText = q('#swPNoteText'), pBtn = q('#swPortalNext'), pReset = q('#swPortalReset');
    let done = 2;
    function paintPortal(isNew) {
      tlLis.forEach((li, i) => { li.classList.toggle('is-done', i < done); li.classList.toggle('is-next', i === done); li.classList.toggle('is-new', !!isNew && i === done - 1); });
      docLis.forEach((li, i) => li.classList.toggle('is-done', done >= DOC_AT[i]));
      const pct = done / 5 * 100;
      pStage.textContent = TL[done - 1];
      pNext.textContent = done < 5 ? TL[done] : 'none, file complete';
      pBar.style.width = pct + '%';
      pMeter.setAttribute('aria-valuenow', String(pct));
      tween(pPct, pct, v => Math.round(v) + '%', 500);
      pPill.textContent = done >= 5 ? 'Complete' : 'In progress';
      pPill.classList.toggle('is-final', done >= 5);
      pNoteText.textContent = NOTES[done - 1];
      pBtn.disabled = done >= 5;
      pBtn.textContent = done >= 5 ? 'All stages complete' : 'Simulate Status Update';
      if (isNew) retrigger(pNote, 'is-flash');
      portal.dataset.stage = done;
    }
    pBtn.addEventListener('click', () => { if (done < 5) { done++; paintPortal(true); } });
    pReset.addEventListener('click', () => { done = 2; pNote.classList.remove('is-flash'); paintPortal(false); });
    paintPortal(false);

    /* ---------- 02 Calculator (illustrative estimate: hours × rate × 52 ÷ 12) ---------- */
    const hours = q('#swHours'), rate = q('#swRate'), hoursOut = q('#swHoursOut'), rateOut = q('#swRateOut');
    const calcOut = q('#swCalcOut'), calcYear = q('#swCalcYear'), weekBar = q('#swWeekBar'), weekPct = q('#swWeekPct');
    const result = q('#swResult'), flowLis = qa('#swFlow li'), calc = q('#swCalc');
    let flowTimer = null, pulseTimer = null;
    function calcNow(fromUser) {
      const h = Math.min(80, Math.max(1, +hours.value || 1)), r = Math.min(150, Math.max(15, +rate.value || 15));
      const month = h * r * 52 / 12, year = h * r * 52, wk = Math.round(h / 40 * 100);
      hoursOut.textContent = h + ' hrs'; rateOut.textContent = '$' + r;
      hours.setAttribute('aria-valuetext', h + ' hours a week'); rate.setAttribute('aria-valuetext', r + ' dollars an hour');
      tween(calcOut, month, money, 400); tween(calcYear, year, money, 400);
      weekBar.style.width = Math.min(100, wk) + '%'; weekPct.textContent = wk + '%';
      calc.dataset.month = Math.round(month);
      if (!fromUser) return;
      clearTimeout(flowTimer); clearTimeout(pulseTimer);
      flowLis.forEach((li, i) => li.classList.toggle('is-on', i < 2));
      result.classList.add('is-pulse');
      pulseTimer = setTimeout(() => result.classList.remove('is-pulse'), 300);
      flowTimer = setTimeout(() => flowLis[2].classList.add('is-on'), RM ? 0 : 600);
    }
    [hours, rate].forEach(inp => inp.addEventListener('input', () => calcNow(true)));
    calcNow(false);

    /* ---------- 03 Operations dashboard (fictional tasks) ---------- */
    const ops = q('#swOps'), taskLis = qa('#swTasks li'), boxes = qa('#swTasks input'), board = q('#swBoard'), taskList = q('#swTasks');
    const kT = q('#swOT'), kP = q('#swOP'), kC = q('#swOC'), oPct = q('#swOPct'), oBar = q('#swOBar'), act = q('#swAct'), opsReset = q('#swOpsReset');
    const viewBtns = qa('.sw-seg button');
    const TASKS = taskLis.map(li => ({ t: li.querySelector('.sw-tt').textContent, who: li.querySelector('.sw-av').textContent }));
    const INIT = [true, true, false, false, false, false];
    const actInit = act.innerHTML;
    let state = INIT.slice(), view = 'list';
    function paintOps() {
      const c = state.filter(Boolean).length, n = state.length, pct = Math.round(c / n * 100);
      taskLis.forEach((li, i) => { li.classList.toggle('is-done', state[i]); boxes[i].checked = state[i]; li.querySelector('.sw-st').textContent = state[i] ? 'Done' : 'Pending'; });
      [[kT, n], [kP, n - c], [kC, c]].forEach(([el, v]) => { if (el.textContent !== String(v)) { el.textContent = v; if (!RM) retrigger(el, 'is-bump'); } });
      tween(oPct, pct, v => Math.round(v) + '%', 500);
      oBar.style.width = pct + '%';
      ops.dataset.done = c;
      if (view === 'board') renderBoard();
    }
    function log(msg) {
      const li = document.createElement('li'); li.textContent = msg;
      act.prepend(li);
      while (act.children.length > 3) act.lastElementChild.remove();
    }
    function setTask(i, v) {
      if (state[i] === v) return;
      state[i] = v;
      log(`${TASKS[i].who} ${v ? 'completed' : 'reopened'} “${TASKS[i].t}”`);
      paintOps();
    }
    boxes.forEach((b, i) => b.addEventListener('change', () => setTask(i, b.checked)));
    function renderBoard(focusI) {
      const col = (label, isDone) => {
        const items = TASKS.map((t, i) => [t, i]).filter(([, i]) => state[i] === isDone);
        return `<div class="sw-bcol"><p>${label}<span>${items.length}</span></p>${items.map(([t, i]) => `<button class="sw-bcard" data-task="${i}" type="button">${esc(t.t)}<em>${isDone ? 'Reopen' : 'Mark done'}</em></button>`).join('')}</div>`;
      };
      board.innerHTML = col('To do', false) + col('Done', true);
      if (focusI != null) { const b = board.querySelector(`[data-task="${focusI}"]`); if (b) b.focus(); }
    }
    board.addEventListener('click', e => {
      const b = e.target.closest('.sw-bcard'); if (!b) return;
      const i = +b.dataset.task; setTask(i, !state[i]); renderBoard(i);
    });
    viewBtns.forEach(b => b.addEventListener('click', () => {
      view = b.dataset.view;
      viewBtns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      taskList.hidden = view !== 'list'; board.hidden = view !== 'board';
      if (view === 'board') renderBoard();
      ops.dataset.view = view;
    }));
    opsReset.addEventListener('click', () => { state = INIT.slice(); act.innerHTML = actInit; paintOps(); });
    paintOps();

    /* ---------- Page lifecycle: stop everything when leaving, resume on return ---------- */
    function syncAll() {
      if (!isOpen() || document.hidden) {
        clearTimeout(flowTimer); clearTimeout(pulseTimer); result.classList.remove('is-pulse');
        tweens.forEach((id, el) => { cancelAnimationFrame(id); el.textContent = el === calcOut || el === calcYear ? money(+el.dataset.v) : Math.round(+el.dataset.v) + '%'; });
        tweens.clear();
      }
      ecoSync();
    }
    document.addEventListener('visibilitychange', syncAll);
    addEventListener('hashchange', () => requestAnimationFrame(() => { setTop(); if (isOpen()) drawWires(); syncAll(); }));
    if (isOpen()) requestAnimationFrame(drawWires);
  })();
  /* ================= IT Services page (runs once; demos only run while the page is open, on screen and the tab is visible) ================= */
  (function itPage() {
    const page = document.querySelector('[data-page="it"]');
    if (!page) return;
    document.documentElement.classList.add('ix-js');
    const RM = reduce.matches;
    const isOpen = () => page.classList.contains('active');
    const q = s => page.querySelector(s);
    const qa = s => [...page.querySelectorAll(s)];
    const hasIO = 'IntersectionObserver' in window;
    const retrigger = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
    const clamp = v => Math.max(0, Math.min(1, v));

    const hdr = document.querySelector('.site-header');
    const setTop = () => page.style.setProperty('--ix-top', (hdr ? hdr.offsetHeight : 76) + 'px');
    setTop(); addEventListener('resize', setTop);

    /* Step runner: pauses off screen, on other pages and in hidden tabs; resumes where it stopped */
    const runners = [];
    function runner(el, total, ms, paint, opts) {
      opts = opts || {};
      let s = total, t = null, onScreen = !hasIO, playing = false, autoDone = false;
      const ok = () => onScreen && isOpen() && !document.hidden;
      const setRun = v => { el.dataset.running = String(v); };
      function next() {
        clearTimeout(t);
        if (!playing || !ok()) { setRun(false); return; }
        setRun(true);
        t = setTimeout(() => { s++; paint(s); if (s >= total) { playing = false; setRun(false); if (opts.done) opts.done(); } else next(); }, ms);
      }
      const r = {
        start() { if (RM) { r.finish(); return; } s = 0; paint(0); playing = true; if (opts.begin) opts.begin(); next(); },
        finish() { playing = false; clearTimeout(t); setRun(false); s = total; paint(total); if (opts.done) opts.done(); },
        sync() { if (playing) next(); else { clearTimeout(t); setRun(false); } },
        get playing() { return playing; }
      };
      el.dataset.running = 'false';
      paint(s);
      if (hasIO) new IntersectionObserver(es => {
        onScreen = es[0].isIntersecting;
        if (onScreen && opts.auto && !autoDone && isOpen()) { autoDone = true; if (!RM) r.start(); }
        r.sync();
      }, { threshold: 0.3 }).observe(el);
      runners.push(r);
      return r;
    }

    /* Scroll reveals (content is visible without JS; this only adds motion) */
    const rvs = qa('.ix-rv');
    if (RM || !hasIO) rvs.forEach(e => e.classList.add('ix-in'));
    else {
      const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('ix-in'); ro.unobserve(e.target); } }), { threshold: 0.15 });
      rvs.forEach(e => ro.observe(e));
    }

    /* ---------- Hero: managed IT ecosystem ---------- */
    const eco = q('#ixEco'), stage = q('#ixStage'), svg = q('#ixWires'), con = q('#ixConsole');
    const gBase = svg.querySelector('.ix-wires-base'), gSig = svg.querySelector('.ix-wires-sig');
    const mods = qa('.ix-mod'), svcs = qa('.ix-con-list li'), side = qa('.ix-con-side li'), inds = qa('#ixConInd li');
    const conState = q('#ixConState'), ecoBar = q('#ixEcoBar'), ecoStatus = q('#ixEcoStatus'), ecoPause = q('#ixEcoPause'), ecoReplay = q('#ixEcoReplay');
    const NS = 'http://www.w3.org/2000/svg';
    let sigs = [];
    function drawWires() {
      if (getComputedStyle(svg).display === 'none') return;
      const G = stage.getBoundingClientRect();
      if (!G.width) return;
      const A = con.getBoundingClientRect(), acy = A.top + A.height / 2;
      const ds = mods.map(m => {
        const r = m.getBoundingClientRect(), left = r.right <= A.left + 1;
        const x1 = (left ? r.right : r.left) - G.left, y1 = r.top + r.height / 2 - G.top;
        const x2 = (left ? A.left : A.right) - G.left, y2 = acy + (r.top + r.height / 2 - acy) * 0.45 - G.top;
        const dx = (x2 - x1) / 2;
        return `M${x1.toFixed(1)} ${y1.toFixed(1)}C${(x1 + dx).toFixed(1)} ${y1.toFixed(1)} ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
      });
      svg.setAttribute('viewBox', `0 0 ${G.width.toFixed(0)} ${G.height.toFixed(0)}`);
      const mk = (d, sig) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); if (sig) p.setAttribute('pathLength', '100'); return p; };
      gBase.replaceChildren(...ds.map(d => mk(d)));
      sigs = ds.map(d => mk(d, true));
      gSig.replaceChildren(...sigs);
      paintEco();
    }
    const MSG = ['Google Workspace active', 'Cloud storage connected', 'Website hosting active', 'CRM connected', 'Console: all four services managed', 'Management, protection and monitoring in place'];
    let step = -1, ecoTimer = null, userPaused = RM, ecoOn = !hasIO;
    function paintEco() {
      mods.forEach((m, i) => { m.classList.toggle('is-on', step >= i); m.classList.toggle('is-now', step === i); });
      sigs.forEach((p, i) => p.classList.toggle('is-on', step >= i));
      svcs.forEach((li, i) => { li.classList.toggle('is-on', step >= i); li.querySelector('b').textContent = step >= i ? 'Managed' : 'Waiting'; });
      side.forEach((l, i) => l.classList.toggle('is-on', step >= 4 ? i === 0 : i === Math.max(0, Math.min(3, step))));
      inds.forEach(l => l.classList.toggle('is-on', step >= 5));
      conState.textContent = step >= 4 ? 'All services managed' : step >= 0 ? `Connecting ${step + 1} of 4` : 'Connecting services';
      conState.classList.toggle('is-ok', step >= 4);
      ecoBar.style.width = (step + 1) / 6 * 100 + '%';
      ecoStatus.textContent = step < 0 ? 'Managed IT, connected' : MSG[step];
      eco.dataset.step = step;
    }
    const ecoShouldRun = () => !userPaused && ecoOn && isOpen() && !document.hidden;
    function ecoTick() {
      clearTimeout(ecoTimer);
      if (!ecoShouldRun()) { eco.dataset.running = 'false'; return; }
      eco.dataset.running = 'true';
      if (step >= 5) { ecoTimer = setTimeout(() => { step = -1; paintEco(); ecoTick(); }, 2200); return; }
      ecoTimer = setTimeout(() => { step++; paintEco(); ecoTick(); }, step < 0 ? 350 : 900);
    }
    function ecoSync() { if (ecoShouldRun()) { if (eco.dataset.running !== 'true') ecoTick(); } else { clearTimeout(ecoTimer); eco.dataset.running = 'false'; } }
    function ecoSetPaused(v) { userPaused = v; ecoPause.setAttribute('aria-pressed', String(v)); ecoPause.textContent = v ? 'Play' : 'Pause'; ecoSync(); }
    ecoPause.addEventListener('click', () => ecoSetPaused(!userPaused));
    ecoReplay.addEventListener('click', () => {
      clearTimeout(ecoTimer); eco.dataset.running = 'false';
      if (RM) { step = 5; paintEco(); return; }
      step = -1; paintEco(); ecoSetPaused(false);
    });
    if (RM) { step = 5; ecoSetPaused(true); }
    eco.dataset.running = 'false';
    paintEco();
    if (hasIO) new IntersectionObserver(es => { ecoOn = es[0].isIntersecting; ecoSync(); }, { threshold: 0.25 }).observe(eco);
    if ('ResizeObserver' in window) new ResizeObserver(() => drawWires()).observe(stage);

    /* ---------- Sticky service navigation ---------- */
    const links = qa('.ix-subnav a'), list = q('.ix-subnav ul');
    const setActive = id => links.forEach(a => {
      if (a.dataset.ixTarget === id) {
        if (a.getAttribute('aria-current') !== 'true' && list.scrollWidth > list.clientWidth) list.scrollTo({ left: a.offsetLeft - 16, behavior: RM ? 'auto' : 'smooth' });
        a.setAttribute('aria-current', 'true');
      } else a.removeAttribute('aria-current');
    });
    links.forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      const sec = document.getElementById(a.dataset.ixTarget);
      if (!sec) return;
      sec.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
      const h = sec.querySelector('h2'); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
      setActive(a.dataset.ixTarget);
    }));
    if (hasIO) {
      const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && isOpen()) setActive(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
      links.forEach(a => { const s = document.getElementById(a.dataset.ixTarget); if (s) so.observe(s); });
    }

    /* ---------- 01 Workspace admin (fictional users, no real account) ---------- */
    const ws = q('#ixWs'), rows = qa('#ixUsers .ix-user'), wsNote = q('#ixWsNote');
    const addBtn = q('#ixWsAdd'), remBtn = q('#ixWsRemove'), wsReset = q('#ixWsReset');
    const APPS = ['Gmail', 'Drive', 'Calendar'];
    const INIT = () => [
      { show: true, apps: [1, 1, 1], perm: 'Clients: Manager', st: 'Active', kind: 'ok' },
      { show: true, apps: [1, 1, 1], perm: 'Clients: Editor', st: 'Active', kind: 'ok' },
      { show: true, apps: [1, 1, 1], perm: 'Clients: Editor', st: 'Active', kind: 'ok' },
      { show: false, apps: [0, 0, 0], perm: 'No drive access', st: 'Creating account', kind: 'pending' }
    ];
    let users = INIT(), added = false, removed = false, wsQ = [], wsT = null, wsEnd = null;
    const appLabel = a => { const on = APPS.filter((_, i) => a[i]), off = APPS.filter((_, i) => !a[i]); return !off.length ? 'Gmail, Drive and Calendar on' : !on.length ? 'All apps off' : `${on.join(' and ')} on, ${off.join(' and ')} off`; };
    function paintUsers(cue) {
      rows.forEach((row, i) => {
        const u = users[i];
        row.hidden = !u.show;
        row.querySelectorAll('.ix-appdots i').forEach((d, k) => d.classList.toggle('on', !!u.apps[k]));
        row.querySelector('.ix-appdots').setAttribute('aria-label', appLabel(u.apps));
        row.querySelector('.ix-perm').textContent = u.perm;
        const st = row.querySelector('.ix-st'); st.textContent = u.st;
        st.classList.toggle('is-pending', u.kind === 'pending'); st.classList.toggle('is-off', u.kind === 'off');
        row.classList.toggle('is-off', u.kind === 'off');
        row.classList.toggle('is-busy', !!u.busy);
      });
      if (cue && !RM) {
        const row = rows[cue.u];
        if (cue.enter) retrigger(row, 'is-enter');
        if (cue.app != null) { const d = row.querySelectorAll('.ix-appdots i')[cue.app]; d.classList.add('is-pop'); setTimeout(() => d.classList.remove('is-pop'), 280); }
        if (cue.perm) retrigger(row.querySelector('.ix-perm'), 'is-flash');
      }
      addBtn.disabled = added || wsQ.length > 0;
      remBtn.disabled = removed || wsQ.length > 0;
      ws.dataset.users = users.filter(u => u.show && u.kind !== 'off').length;
      ws.dataset.busy = String(wsQ.length > 0);
    }
    const note = t => { wsNote.textContent = t; if (!RM) retrigger(wsNote, 'is-flash'); };
    function wsNext() {
      clearTimeout(wsT);
      if (!wsQ.length) { const e = wsEnd; wsEnd = null; if (e) e(); paintUsers(); return; }
      wsT = setTimeout(() => { wsQ.shift()(); wsNext(); }, 650);
    }
    function wsPlay(steps) {
      wsQ = steps.slice(1); steps[0]();
      if (RM) wsFlush(); else wsNext();
    }
    function wsFlush() { clearTimeout(wsT); while (wsQ.length) wsQ.shift()(); const e = wsEnd; wsEnd = null; if (e) e(); paintUsers(); }
    addBtn.addEventListener('click', () => {
      if (added || wsQ.length) return;
      const u = users[3];
      wsPlay([
        () => { Object.assign(u, { show: true, busy: true, st: 'Creating account', kind: 'pending' }); added = true; paintUsers({ u: 3, enter: true }); note('Creating an account for Jordan Kim...'); },
        () => { u.st = 'Account created'; paintUsers(); note('Account created on yourbusiness.ca'); },
        ...[0, 1, 2].map(k => () => { u.apps[k] = 1; paintUsers({ u: 3, app: k }); note(`${APPS[k]} enabled for Jordan Kim`); }),
        () => { u.perm = 'Clients: Editor'; paintUsers({ u: 3, perm: true }); note('Shared drive permission assigned: Clients, Editor'); },
        () => { Object.assign(u, { busy: false, st: 'Active', kind: 'ok' }); paintUsers(); note('Done: Jordan Kim is set up with Gmail, Drive, Calendar and the Clients drive. Fictional demo.'); }
      ]);
    });
    remBtn.addEventListener('click', () => {
      if (removed || wsQ.length) return;
      const u = users[2];
      wsPlay([
        () => { Object.assign(u, { busy: true, st: 'Suspending sign-in', kind: 'pending' }); removed = true; paintUsers(); note('Suspending sign-in for Dana Cole...'); },
        ...[0, 1, 2].map(k => () => { u.apps[k] = 0; paintUsers({ u: 2, app: k }); note(`${APPS[k]} access removed`); }),
        () => { u.perm = 'No drive access'; paintUsers({ u: 2, perm: true }); note('Shared drive access removed. Files stay with the team.'); },
        () => { Object.assign(u, { busy: false, st: 'Access removed', kind: 'off' }); paintUsers(); note('Done: Dana Cole can no longer sign in. Fictional demo.'); }
      ]);
    });
    wsReset.addEventListener('click', () => { clearTimeout(wsT); wsQ = []; wsEnd = null; users = INIT(); added = removed = false; paintUsers(); wsNote.textContent = 'Three fictional users on an example domain.'; });
    paintUsers();

    /* ---------- 02 Backup simulation ---------- */
    const bk = q('#ixBk'), bkRun = q('#ixBkRun'), bkSteps = qa('#ixBkSteps li'), bkFiles = qa('#ixBkFiles li'), bkLane = q('#ixBkLane');
    const bkPct = q('#ixBkPct'), bkBar = q('#ixBkBar'), bkNote = q('#ixBkNote'), bkCount = q('#ixBkCount'), bkNodes = qa('#ixBk .ix-bk-node');
    const BK_NOTE = ['Scanning source files (simulation)', 'Transferring selected folders', 'Verifying the backup copy', 'Recording backup status', 'Demo run complete. Monitoring: next scheduled check logged.'];
    function paintBk(t) {
      const ph = t >= 18 ? 4 : t >= 16 ? 3 : t >= 13 ? 2 : t >= 3 ? 1 : 0;
      const verified = t >= 16 ? 4 : t < 13 ? 0 : Math.min(4, Math.floor((t - 12) * 4 / 3));
      bkSteps.forEach((li, i) => { li.classList.toggle('is-done', i < ph); li.classList.toggle('is-now', i === ph && ph < 4); });
      let copied = 0;
      bkFiles.forEach((li, i) => {
        const p = t >= 12 ? 1 : t < 3 ? 0 : clamp((t - 3 - i * 1.5) / 4.5);
        if (p === 1) copied++;
        li.querySelector('b').style.width = Math.round(p * 100) + '%';
        const okv = i < verified;
        li.classList.toggle('is-ok', okv);
        li.querySelector('em').textContent = okv ? 'Verified' : p === 1 ? 'Copied' : p > 0 ? 'Copying' : ph === 0 && t > 0 ? 'Scanning' : 'Queued';
      });
      bkCount.textContent = copied;
      const pct = Math.round(t / 20 * 100);
      bkPct.textContent = pct + '%'; bkBar.style.width = pct + '%';
      bkLane.classList.toggle('is-flow', ph === 1 && !RM);
      bkNodes[0].classList.toggle('is-on', t > 0 && ph <= 1); bkNodes[1].classList.toggle('is-on', ph >= 1 && ph < 4);
      bkNote.textContent = t === 0 ? 'Ready to run the demo backup' : BK_NOTE[ph];
      bk.dataset.step = t;
    }
    const bkR = runner(bk, 20, 350, paintBk, { auto: true, begin: () => { bkRun.disabled = true; }, done: () => { bkRun.disabled = false; } });
    bkRun.addEventListener('click', () => { if (!bkR.playing) bkR.start(); });

    /* ---------- 03 Website health check simulation ---------- */
    const host = q('#ixHost'), hostRun = q('#ixHostRun'), checks = qa('#ixChecks li'), hostNote = q('#ixHostNote'), hostLine = q('#ixHostLine'), hostLog = q('#ixHostLog');
    const OK_TXT = checks.map(li => li.querySelector('b').textContent);
    const CHK_NOTE = ['Checking website availability (simulated)', 'Reviewing hosting configuration (simulated)', 'Reviewing maintenance and update status (simulated)', 'Reviewing backup status (simulated)'];
    const LOG_TXT = 'Health check run (demo)';
    let hostRan = false;
    function paintHost(t) {
      checks.forEach((li, i) => {
        const ok = t >= 3 + 2 * i, run = !ok && t >= 1 + 2 * i;
        li.classList.toggle('is-run', run); li.classList.toggle('is-ok', ok);
        li.classList.toggle('is-new', ok && t === 3 + 2 * i);
        li.querySelector('b').textContent = ok ? OK_TXT[i] : run ? 'Checking...' : 'Waiting';
      });
      if (t === 1 && !RM) retrigger(hostLine, 'is-draw');
      hostNote.textContent = t === 0 ? 'Ready to run the demo check' : t >= 10 ? 'Demo health check complete. A simulation, not a security assessment.' : CHK_NOTE[Math.min(3, Math.floor((t - 1) / 2))];
      if (t >= 10 && hostRan && hostLog.firstElementChild.textContent !== LOG_TXT) {
        const li = document.createElement('li'); li.textContent = LOG_TXT; li.className = 'is-new'; hostLog.prepend(li);
        while (hostLog.children.length > 3) hostLog.lastElementChild.remove();
      }
      host.dataset.step = t;
    }
    const hostR = runner(host, 10, 600, paintHost, { auto: true, begin: () => { hostRun.disabled = true; hostRan = true; }, done: () => { hostRun.disabled = false; } });
    hostRun.addEventListener('click', () => { if (!hostR.playing) { hostRan = true; hostR.start(); } });

    /* ---------- 04 CRM setup simulation (fictional records, nothing collected) ---------- */
    const crm = q('#ixCrm'), crmRun = q('#ixCrmRun'), stagesLi = qa('#ixCrmStages li'), recs = qa('#ixCrmRecs li'), dup = q('#ixCrmRecs .ix-dup');
    const fields = qa('#ixCrmFields li'), roles = qa('#ixCrmRoles li'), admin = qa('#ixCrmAdmin li'), crmBar = q('#ixCrmBar'), crmImport = q('#ixCrmImport'), crmNote = q('#ixCrmNote');
    const CRM_NOTE = ['Existing contacts sit in a spreadsheet', 'Importing records into the CRM', 'Reviewing duplicates and organizing records', 'Adding fields that match how you sell', 'Setting team access by role', 'Ongoing administration in place', 'Example setup complete: records organized, fields added, team access set.'];
    function paintCrm(s) {
      stagesLi.forEach((li, i) => { li.classList.toggle('is-done', i < s); li.classList.toggle('is-now', i === s && s < 6); });
      crmBar.style.width = s >= 1 ? '100%' : '0%';
      crmImport.textContent = s >= 1 ? 'Imported from spreadsheet' : 'Spreadsheet ready';
      recs.forEach((li, i) => { li.classList.toggle('is-on', s >= 1); li.style.transitionDelay = s >= 1 && !RM ? i * 90 + 'ms' : '0ms'; });
      dup.classList.toggle('is-merged', s >= 2);
      dup.querySelector('small').textContent = s >= 2 ? 'Duplicate of Maria Lopez' : 'Possible duplicate';
      fields.forEach(li => li.classList.toggle('is-on', s >= 3));
      roles.forEach(li => li.classList.toggle('is-on', s >= 4));
      admin.forEach(li => li.classList.toggle('is-on', s >= 5));
      crmNote.textContent = CRM_NOTE[s];
      crm.dataset.step = s;
    }
    const crmR = runner(crm, 6, 1000, paintCrm, { auto: true, begin: () => { crmRun.disabled = true; }, done: () => { crmRun.disabled = false; } });
    crmRun.addEventListener('click', () => { if (!crmR.playing) crmR.start(); });

    /* ---------- Case study architecture (illustrative representation) ---------- */
    const arch = q('#ixArch'), archRun = q('#ixArchRun'), anodes = qa('#ixArch .ix-anode'), alinks = qa('#ixArch .ix-alink');
    const verify = q('#ixVerify'), role = q('#ixRole'), archStatus = q('#ixArchStatus'), facts = qa('.ix-facts li');
    const ARCH_MSG = ['Ready', 'Primary business files stay in Dropbox', 'Scheduled backup process activates', 'File signals travel to Wasabi', 'Off-site backup copy in Wasabi', 'Backup copy checked', 'Dropbox to Wasabi, maintained monthly'];
    function paintArch(s) {
      anodes[0].classList.toggle('is-on', s >= 1); anodes[0].classList.toggle('has-docs', s >= 1);
      anodes[1].classList.toggle('is-on', s >= 2); anodes[1].classList.toggle('is-busy', s >= 2 && s <= 3 && !RM);
      anodes[2].classList.toggle('is-on', s >= 4); anodes[2].classList.toggle('has-docs', s >= 4);
      alinks[0].classList.toggle('is-on', s >= 2); alinks[0].classList.toggle('is-flow', (s === 2 || s === 3) && !RM);
      alinks[1].classList.toggle('is-on', s >= 4); alinks[1].classList.toggle('is-flow', (s === 3 || s === 4) && !RM);
      verify.classList.toggle('is-on', s >= 5);
      role.classList.toggle('is-on', s >= 6);
      facts.forEach((f, i) => f.classList.toggle('is-on', s >= 6 ? i === 2 : s >= 3 ? i === 1 : s >= 1 && i === 0));
      archStatus.textContent = ARCH_MSG[s];
      arch.dataset.step = s;
    }
    const archR = runner(arch, 6, 900, paintArch, { auto: true, begin: () => { archRun.disabled = true; }, done: () => { archRun.disabled = false; } });
    archRun.addEventListener('click', () => { if (!archR.playing) archR.start(); });

    /* ---------- Page lifecycle: stop everything when leaving, resume on return ---------- */
    function syncAll() {
      if (!isOpen() || document.hidden) wsFlush();
      ecoSync(); runners.forEach(r => r.sync());
    }
    document.addEventListener('visibilitychange', syncAll);
    addEventListener('hashchange', () => requestAnimationFrame(() => { setTop(); if (isOpen()) drawWires(); syncAll(); }));
    if (isOpen()) requestAnimationFrame(drawWires);
  })();
  /* ================= How We Work page (runs once; demos only run while the page is open, on screen and the tab is visible) ================= */
  (function howPage() {
    const page = document.querySelector('[data-page="how-we-work"]');
    if (!page) return;
    document.documentElement.classList.add('hw-js');
    const RM = reduce.matches;
    const isOpen = () => page.classList.contains('active');
    const q = s => page.querySelector(s);
    const qa = s => [...page.querySelectorAll(s)];
    const hasIO = 'IntersectionObserver' in window;
    const NS = 'http://www.w3.org/2000/svg';
    const curve = (x1, y1, x2, y2) => { const dx = (x2 - x1) / 2; return `M${x1.toFixed(1)} ${y1.toFixed(1)}C${(x1 + dx).toFixed(1)} ${y1.toFixed(1)} ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`; };
    const mkPath = (d, sig, cls) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); if (sig) p.setAttribute('pathLength', '100'); if (cls) p.setAttribute('class', cls); return p; };

    /* Step runner: pauses off screen, on other pages, in hidden tabs, or when its stage panel is hidden */
    const runners = [];
    function runner(el, total, ms, paint, opts) {
      opts = opts || {};
      let s = total, t = null, onScreen = !hasIO, playing = false, autoDone = false;
      const ok = () => onScreen && isOpen() && !document.hidden && (!opts.visible || opts.visible());
      const setRun = v => { el.dataset.running = String(v); };
      function next() {
        clearTimeout(t);
        if (!playing || !ok()) { setRun(false); return; }
        setRun(true);
        t = setTimeout(() => { s++; paint(s); if (s >= total) { playing = false; setRun(false); if (opts.done) opts.done(); } else next(); }, ms);
      }
      const r = {
        start() { if (RM) { r.finish(); return; } s = 0; paint(0); playing = true; if (opts.begin) opts.begin(); next(); },
        finish() { playing = false; clearTimeout(t); setRun(false); s = total; paint(total); if (opts.done) opts.done(); },
        sync() { if (playing) next(); else { clearTimeout(t); setRun(false); } },
        get playing() { return playing; }
      };
      el.dataset.running = 'false';
      paint(s);
      if (hasIO) new IntersectionObserver(es => {
        onScreen = es[0].isIntersecting;
        if (onScreen && opts.auto && !autoDone && isOpen()) { autoDone = true; if (!RM) r.start(); }
        r.sync();
      }, { threshold: 0.3 }).observe(el);
      runners.push(r);
      return r;
    }

    /* Scroll reveals (content is visible without JS; this only adds motion) */
    const rvs = qa('.hw-rv');
    if (RM || !hasIO) rvs.forEach(e => e.classList.add('hw-in'));
    else {
      const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('hw-in'); ro.unobserve(e.target); } }), { threshold: 0.15 });
      rvs.forEach(e => ro.observe(e));
    }

    /* ---------- Hero: client and One Shot Marketing connected through the approved plan ---------- */
    const eco = q('#hwEco'), stage = q('#hwStage'), svg = q('#hwWires'), plan = q('#hwPlan');
    const gBase = svg.querySelector('.hw-wires-base'), gSig = svg.querySelector('.hw-wires-sig');
    const cLis = qa('#hwClient li'), oLis = qa('#hwOsm li'), bti = qa('#hwBti li');
    const ecoBar = q('#hwEcoBar'), ecoStatus = q('#hwEcoStatus'), ecoPause = q('#hwEcoPause'), ecoReplay = q('#hwEcoReplay');
    let cSig = [], oSig = [];
    function drawWires() {
      if (getComputedStyle(svg).display === 'none') return;
      const G = stage.getBoundingClientRect();
      if (!G.width) return;
      const P = plan.getBoundingClientRect(), pcy = P.top + P.height / 2;
      const dC = cLis.map((li, i) => { const r = li.getBoundingClientRect(); return curve(r.right - G.left, r.top + r.height / 2 - G.top, P.left - G.left, pcy + (i - 1) * 10 - G.top); });
      const dO = oLis.map((li, i) => { const r = li.getBoundingClientRect(); return curve(P.right - G.left, pcy + (i - 2) * 7 - G.top, r.left - G.left, r.top + r.height / 2 - G.top); });
      svg.setAttribute('viewBox', `0 0 ${G.width.toFixed(0)} ${G.height.toFixed(0)}`);
      gBase.replaceChildren(...dC.concat(dO).map(d => mkPath(d)));
      cSig = dC.map(d => mkPath(d, true)); oSig = dO.map(d => mkPath(d, true, 'o'));
      gSig.replaceChildren(...cSig, ...oSig);
      paintEco();
    }
    const MSG = ['Business requirements shared', 'One Shot Marketing drafts the strategy', 'Decisions and plan move between both sides', 'Plan approved by you (illustrative)', 'Build and test', 'Ongoing improvement'];
    const C_AT = [0, 2, 3], O_AT = [1, 4, 4, 4, 5], BTI_AT = [4, 4, 5];
    let step = -1, ecoTimer = null, userPaused = RM, ecoOn = !hasIO;
    function paintEco() {
      cLis.forEach((li, i) => { li.classList.toggle('is-on', step >= C_AT[i]); li.classList.toggle('is-now', step === C_AT[i]); });
      oLis.forEach((li, i) => { li.classList.toggle('is-on', step >= O_AT[i]); li.classList.toggle('is-now', step === O_AT[i]); });
      cSig.forEach((p, i) => p.classList.toggle('is-on', step >= C_AT[i]));
      oSig.forEach((p, i) => p.classList.toggle('is-on', step >= O_AT[i]));
      bti.forEach((li, i) => li.classList.toggle('is-on', step >= BTI_AT[i]));
      plan.classList.toggle('is-on', step >= 1);
      plan.classList.toggle('is-approved', step >= 3);
      ecoBar.style.width = (step + 1) / 6 * 100 + '%';
      ecoStatus.textContent = step < 0 ? 'You approve, we build and run' : MSG[step];
      eco.dataset.step = step;
    }
    const ecoShouldRun = () => !userPaused && ecoOn && isOpen() && !document.hidden;
    function ecoTick() {
      clearTimeout(ecoTimer);
      if (!ecoShouldRun()) { eco.dataset.running = 'false'; return; }
      eco.dataset.running = 'true';
      if (step >= 5) { ecoTimer = setTimeout(() => { step = -1; paintEco(); ecoTick(); }, 2200); return; }
      ecoTimer = setTimeout(() => { step++; paintEco(); ecoTick(); }, step < 0 ? 350 : 900);
    }
    function ecoSync() { if (ecoShouldRun()) { if (eco.dataset.running !== 'true') ecoTick(); } else { clearTimeout(ecoTimer); eco.dataset.running = 'false'; } }
    function ecoSetPaused(v) { userPaused = v; ecoPause.setAttribute('aria-pressed', String(v)); ecoPause.textContent = v ? 'Play' : 'Pause'; ecoSync(); }
    ecoPause.addEventListener('click', () => ecoSetPaused(!userPaused));
    ecoReplay.addEventListener('click', () => {
      clearTimeout(ecoTimer); eco.dataset.running = 'false';
      if (RM) { step = 5; paintEco(); return; }
      step = -1; paintEco(); ecoSetPaused(false);
    });
    if (RM) { step = 5; ecoSetPaused(true); }
    eco.dataset.running = 'false';
    paintEco();
    if (hasIO) new IntersectionObserver(es => { ecoOn = es[0].isIntersecting; ecoSync(); }, { threshold: 0.25 }).observe(eco);

    /* ---------- Roadmap: selectable stages (WAI-ARIA tabs) ---------- */
    const tabs = qa('.hw-tab'), panels = qa('.hw-panel'), track = q('#hwTrack'), road = q('#hwTabs');
    let cur = 0, buildSeen = false;

    /* Stage 03: implementation simulation (declared before select() uses it) */
    const v3 = q('#hwV3'), mods = qa('#hwMods li'), tests = qa('#hwTests li'), ready = q('#hwReady'), buildRun = q('#hwBuildRun');
    function paintBuild(t) {
      mods.forEach((li, i) => { li.classList.toggle('is-wait', t < i + 1); li.classList.toggle('is-now', t === i + 1); });
      tests.forEach((li, i) => { li.classList.toggle('is-wait', t < i + 7); li.classList.toggle('is-now', t === i + 6); });
      ready.classList.toggle('is-on', t >= 11);
      v3.dataset.step = t;
    }
    const buildR = runner(v3, 11, 550, paintBuild, { visible: () => cur === 2, begin: () => { buildRun.disabled = true; }, done: () => { buildRun.disabled = false; } });
    buildRun.addEventListener('click', () => { if (!buildR.playing) { buildSeen = true; buildR.start(); } });

    /* Stage 04: improvement loop runs only while visible */
    const v4 = q('#hwV4');
    let v4On = !hasIO;
    function syncLoop() { v4.classList.toggle('is-live', !RM && v4On && cur === 3 && isOpen() && !document.hidden); }
    if (hasIO) new IntersectionObserver(es => { v4On = es[0].isIntersecting; syncLoop(); }, { threshold: 0.2 }).observe(v4);

    function select(i, focus) {
      cur = i;
      tabs.forEach((t, k) => {
        t.setAttribute('aria-selected', String(k === i));
        t.tabIndex = k === i ? 0 : -1;
        t.classList.toggle('is-done', k < i);
      });
      panels.forEach((p, k) => p.classList.toggle('is-active', k === i));
      track.style.width = i / 3 * 100 + '%';
      road.dataset.stage = i;
      if (focus) tabs[i].focus();
      if (i === 2 && !buildSeen && !RM) { buildSeen = true; buildR.start(); }
      syncAll();
    }
    tabs.forEach((t, k) => {
      t.addEventListener('click', () => select(k, false));
      t.addEventListener('keydown', e => {
        const map = { ArrowRight: (k + 1) % 4, ArrowLeft: (k + 3) % 4, Home: 0, End: 3 };
        if (e.key in map) { e.preventDefault(); select(map[e.key], true); }
      });
    });

    /* Stage 02: simulated approval (no agreement is created, nothing is sent) */
    const apBox = q('#hwApprove'), apBtn = q('#hwApBtn'), apNext = q('#hwApNext'), apState = q('#hwApState');
    let approved = false;
    function paintApproval() {
      apBox.classList.toggle('is-approved', approved);
      apState.textContent = approved ? 'Approved in this demo. Build and test can start.' : 'Waiting for your review';
      apBtn.textContent = approved ? 'Reset Demo' : 'Simulate Approval';
      apNext.hidden = !approved;
      apBox.dataset.approved = String(approved);
    }
    apBtn.addEventListener('click', () => { approved = !approved; paintApproval(); });
    apNext.addEventListener('click', () => select(2, true));

    /* ---------- Responsibilities: client input connected to agency work ---------- */
    const resp = q('#hwResp'), rsvg = q('#hwRWires'), rBase = rsvg.querySelector('.hw-rw-base'), rSigG = rsvg.querySelector('.hw-rw-sig');
    const we = qa('#hwWe li'), you = qa('#hwYou li'), partner = q('#hwPartner');
    const PAIRS = [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4], [4, 5]]; // [you, we]
    let rSig = [], rStep = 7, hoverPair = null, respPlaying = false;
    function drawResp() {
      if (getComputedStyle(rsvg).display === 'none') return;
      const G = resp.getBoundingClientRect();
      if (!G.width) return;
      const ds = PAIRS.map(([y, w]) => { const a = we[w].getBoundingClientRect(), b = you[y].getBoundingClientRect(); return curve(a.right - G.left, a.top + a.height / 2 - G.top, b.left - G.left, b.top + b.height / 2 - G.top); });
      rsvg.setAttribute('viewBox', `0 0 ${G.width.toFixed(0)} ${G.height.toFixed(0)}`);
      rBase.replaceChildren(...ds.map(d => mkPath(d)));
      rSig = ds.map(d => mkPath(d, true));
      rSigG.replaceChildren(...rSig);
      paintResp(rStep);
    }
    function paintResp(s) {
      rStep = s;
      rSig.forEach((p, k) => p.classList.toggle('is-on', k < s));
      const hl = hoverPair ? PAIRS.filter(([y, w]) => y === hoverPair.y || w === hoverPair.w) : respPlaying && s >= 1 && s <= 6 ? [PAIRS[s - 1]] : [];
      we.forEach((li, i) => li.classList.toggle('is-hl', hl.some(([, w]) => w === i)));
      you.forEach((li, i) => li.classList.toggle('is-hl', hl.some(([y]) => y === i)));
      partner.classList.toggle('is-on', s >= 7);
      resp.dataset.step = s;
    }
    runner(resp, 7, 650, paintResp, { auto: true, begin: () => { respPlaying = true; }, done: () => { respPlaying = false; paintResp(7); } });
    const hov = p => { hoverPair = p; paintResp(rStep); };
    we.forEach((li, i) => { li.addEventListener('mouseenter', () => hov({ y: -1, w: i })); li.addEventListener('mouseleave', () => hov(null)); });
    you.forEach((li, i) => { li.addEventListener('mouseenter', () => hov({ y: i, w: -1 })); li.addEventListener('mouseleave', () => hov(null)); });

    if ('ResizeObserver' in window) { const ro = new ResizeObserver(() => { drawWires(); drawResp(); }); ro.observe(stage); ro.observe(resp); }
    /* Reveal transforms move the panels after measuring, so redraw once each reveal settles */
    qa('.hw-resp .hw-rv').forEach(e => e.addEventListener('transitionend', ev => { if (ev.target === e && ev.propertyName === 'transform') drawResp(); }));

    /* ---------- Page lifecycle: stop everything when leaving, resume on return ---------- */
    function syncAll() { ecoSync(); runners.forEach(r => r.sync()); syncLoop(); }
    document.addEventListener('visibilitychange', syncAll);
    addEventListener('hashchange', () => requestAnimationFrame(() => { if (isOpen()) { drawWires(); drawResp(); } syncAll(); }));
    select(0, false);
    paintApproval();
    if (isOpen()) requestAnimationFrame(() => { drawWires(); drawResp(); });
  })();
  /* ================= Our Work page (runs once; motion only runs while the page is open, on screen and the tab is visible) ================= */
  (function workPage() {
    const page = document.querySelector('[data-page="work"]');
    if (!page || !$('wkGrid')) return;
    const root = document.documentElement;
    root.classList.add('wk-js');
    /* Wait until the rest of the script has run, so client logos (logoOf) are ready */
    (window.queueMicrotask || (f => Promise.resolve().then(f)))(init);

    function init() {
    const RM = reduce.matches;
    const isOpen = () => page.classList.contains('active');
    const live = () => isOpen() && !document.hidden;
    const q = s => page.querySelector(s);
    const qa = s => [...page.querySelectorAll(s)];
    const hasIO = 'IntersectionObserver' in window;
    const hdr = document.querySelector('.site-header');
    const setTop = () => page.style.setProperty('--wk-top', (hdr ? hdr.offsetHeight : 76) + 'px');
    setTop();

    /* ---------- Data. WORK is the only project source: each entry carries a stable id, a client id and any extra categories ---------- */
    const PROJ = WORK.filter(w => w.id && w.client);
    const EXTRA = { social:'Social Media', leadgen:'Lead Generation', branding:'Branding' };
    const inCat = (p, f) => f === 'all' || p.type === f || (p.also || []).includes(f);
    const FILTERS = Object.entries(Object.assign({}, TYPES, EXTRA)).filter(([k]) => k === 'all' || PROJ.some(p => inCat(p, k)));
    const LABEL = Object.fromEntries(FILTERS);

    /* Presentation per client. Text comes from WORK. Steps and flows are the approved workflow names. */
    const CLIENTS = [
      { id:'tnc', size:'feature', ind:'Immigration consultancy', vis:'tnc',
        asset:'Screenshots of Mira, the client portal and the calculators.', verify:'100 leads in the first 15 days (AI assistant).' },
      { id:'edu', size:'lg', ind:'Education consulting', vis:'case', asset:'None. The client asked to keep its name and creative confidential.' },
      { id:'icc', size:'md', ind:'Immigration consulting', vis:'case', asset:'An ICC Immigration logo, if the client approves.' },
      { id:'ik', size:'lg', ind:'Restaurant and bar', vis:'zoom', img:'ik', steps:[
        ['Discover', 50, 50, 1, 'Homepage on desktop, tablet and mobile, with a reservations button in the hero.'],
        ['Menu', 38, 8, 2.6, 'Food, drinks and specials pages in the main navigation.'],
        ['Reservation', 43, 69, 2.2, 'Reservation form on the homepage.']],
        asset:'An approved live URL, if the card should link to the site.' },
      { id:'jeera', size:'md', ind:'Restaurant', vis:'zoom', img:'jeera', steps:[
        ['Website', 50, 50, 1, 'Homepage on desktop, tablet and mobile.'],
        ['Menu', 43, 72, 2.6, 'View Our Menu and Order Online buttons in the homepage hero.'],
        ['Ordering or Catering', 12, 78, 2.8, 'Catering enquiry form on mobile.']],
        asset:'An approved live URL, plus menu and ordering screenshots.' },
      { id:'dgi', size:'md', ind:'Immigration consultancy', vis:'carousel', flow:['Content strategy', 'Creative production', 'Campaigns', 'Performance tracking'],
        asset:'Approved posts, carousels or ad creative.' },
      { id:'campus', size:'lg', ind:'Education consulting', vis:'flow', flow:['Paid campaigns', 'Audience response', 'Lead generation'],
        asset:'Approved campaign creative.', verify:CAMPUS_LEADS + ' leads every month.' },
      { id:'dt', size:'half', ind:'Permanent makeup and beauty', vis:'case', asset:'Approved ad creative, if the card should show it.' },
      { id:'pbi', size:'half', ind:'Immigration consulting', vis:'case', asset:'Approved ad creative, if the card should show it.' },
      { id:'dll', size:'wide', ind:'Language school', vis:'case', flow:['Meta ads', 'Student enquiries', 'Enrollment process'],
        asset:'Approved ad creative.', verify:'Proposed enrollment figures are held back until they are confirmed. Published figures come from the Meta Ads case study.' },
      { id:'duo', size:'half', ind:'Dental practice', vis:'device', asset:'Website screenshots on desktop and mobile, and the intake form.' },
      { id:'s2', size:'wide', ind:'Mortgage brokerage', vis:'s2', asset:'Brand kit, website screenshots and approved social posts.' },
      { id:'csd', size:'half', ind:'Dental practice', vis:'pages', asset:'Page screenshots, the logo and the consent form.' },
    ].filter(c => PROJ.some(p => p.client === c.id));
    const byId = Object.fromEntries(CLIENTS.map(c => [c.id, c]));
    const projOf = id => PROJ.filter(p => p.client === id);
    const nameOf = id => (projOf(id)[0] || {}).name || '';
    const TNC_FLOW = { 'tnc-ai':['Website enquiry', 'AI assistant response', 'Lead capture'], 'tnc-portal':['Staff status update', 'Client portal', 'Client views progress'],
      'tnc-calc':['User inputs', 'Calculation logic', 'Illustrative results'], 'tnc-backup':['Dropbox', 'Configured backup process', 'Wasabi storage'] };
    const flowOf = (c, p) => TNC_FLOW[p.id] || c.flow || (c.steps ? c.steps.map(s => s[0]) : null);
    const CALCS = ['CRS', 'FSW', 'BC PNP', 'OINP', 'NOC Finder'];
    const logo = name => { try { return logoOf(name) || {}; } catch (e) { return {}; } };
    /* Meta Ads case studies. Figures come from the client case studies (Meta Ads Manager), issued December 8, 2026 */
    const INQ_NOTE = 'Inquiries are Meta’s “messaging conversations started”, as reported in Meta Ads Manager.';
    const CASES = {
      edu: { period:'Oct 8 to Dec 8, 2026', stats:[['2,771', 'Inquiries'], ['$4.01', 'Average cost per inquiry'], ['$11,105', 'Total ad spend in 62 days'], ['126,964', 'People reached']],
        bars:['Inquiries by creative set', [['Creative set A, 4 campaigns', 1639], ['Creative set B, 6 campaigns', 1132]]],
        challenge:'Choosing an education consultant is a high-trust decision. Students compare several firms and want to speak with a real person first. The client needed a large, steady flow of conversations it could turn into consultations.',
        approach:'We ran message-first Meta campaigns built on short videos. Two creative sets ran side by side across 10 campaigns, and most of the budget went to the campaigns with the lowest cost per inquiry.',
        result:'In 62 days, 2,771 prospects started a conversation with the consultancy. That is about 45 new inquiries a day on an average spend of $179 a day.',
        note:'At the client’s request, its name, campaign names and ad creative are kept confidential.' },
      icc: { period:'Four conversation campaigns', stats:[['1,716', 'Inquiries'], ['$4.11', 'Average cost per inquiry'], ['$3.01', 'Cost per inquiry, top campaign'], ['$90', 'Combined daily budget']],
        bars:['Inquiries by campaign', [['Campaign 1', 938], ['Campaign 2', 564], ['Campaign 3', 113], ['Campaign 4', 101]]],
        challenge:'Immigration is a high-stakes decision. People want to ask questions and trust a consultant before they share their details. ICC needed a steady flow of real conversations, not just clicks.',
        approach:'We ran four message-first campaigns on fixed daily budgets, so every ad opens a chat with the consultancy. Small $5-a-day tests checked awareness goals on the side.',
        result:'1,716 conversations across four campaigns. The top campaign alone brought 938 inquiries at $3.01 each and reached 106,439 people.' },
      dt: { period:'Nov 8 to Dec 7, 2026', stats:[['824', 'Inquiries'], ['$3.08', 'Average cost per inquiry'], ['$2,534', 'Total ad spend in 30 days'], ['26,241', 'Local people reached']],
        bars:['Inquiries by campaign', [['Campaign 1, from Nov 14', 358], ['PMU campaign, from Nov 18', 461], ['New PMU campaign, Dec 7', 5]]],
        challenge:'Permanent makeup is a considered purchase. People want to see the work, know the price and ask about healing before they book. Dee’s Touchh needed a steady flow of local inquiries for studio and at-home appointments.',
        approach:'We built message-first Meta campaigns. Every ad opens a direct chat, shows clear prices and targets the four cities the team serves. Video builds trust in the artist, and graphics make the offer easy to act on.',
        result:'In 30 days, 824 people started a conversation with Dee’s Touchh. That is about 27 new inquiries a day on an average spend of $84 a day.' },
      pbi: { period:'Four campaigns', stats:[['258', 'Inquiries'], ['$5.88', 'Average cost per inquiry'], ['$3.63', 'Best cost per inquiry, Nov 16 OINP campaign'], ['$1,517', 'Total ad spend']],
        bars:['Inquiries by campaign', [['OINP, first ad', 64], ['OINP, main campaign', 96], ['OINP, Nov 16 campaign', 14], ['DUI and passport services', 84]]],
        challenge:'Immigration clients need trust before they reach out. OINP employer streams also draw people who are looking for a job, not an application, which wastes consultation time.',
        approach:'Ads named the exact services and stated plainly that Point B does not provide job placement. Every ad led to one low-risk step: a free 15-minute call.',
        result:'258 conversations for $1,517. The OINP campaigns brought 174 of them at $5.14 each, and the November 16 OINP campaign reached $3.63 per inquiry.',
        note:'The Nov 16 campaign spent $50.78, so its $3.63 cost per inquiry comes from a small sample.' },
      dll: { period:'Campaigns launched Sept 25 to Nov 28, 2026', stats:[['422', 'Inquiries'], ['$4.03', 'Average cost per inquiry'], ['$1,702', 'Total ad spend, 9 campaigns'], ['155,356', 'Ad impressions']],
        bars:['Inquiries by campaign group', [['Early tests, Sept 25 to Oct 7', 3], ['November campaigns', 397], ['India test campaign', 22], ['Other test', 0]]],
        challenge:'Learners preparing for TEF or TCF compare many schools, and a full program fee is a big upfront decision. The first test campaigns in September and October started only 3 conversations.',
        approach:'We built the ads around one clear offer: CLB 7 in 150 days for $150 a month, with a free demo class as the next step. Every ad opens a direct chat with the school.',
        result:'Nine campaigns started 422 conversations at $4.03 each. The November campaigns alone brought 397 inquiries at $4.01 each.',
        note:'One November campaign reported 53 conversations for $5.31. Without it, the November cost per inquiry is $4.62.' }
    };
    const caseVis = id => {
      const k = CASES[id]; if (!k) return '';
      const max = Math.max(...k.bars[1].map(b => b[1]), 1);
      return `<div class="wk-case"><div class="wk-case-top"><span class="wk-case-badge">Meta Ads case study</span><span class="wk-case-per">${esc(k.period)}</span></div>
        <dl class="wk-case-stats">${k.stats.map(s => `<div><dt>${esc(s[1])}</dt><dd>${esc(s[0])}</dd></div>`).join('')}</dl>
        <div class="wk-case-bars"><p>${esc(k.bars[0])}</p><ul>${k.bars[1].map(b => `<li><span>${esc(b[0])}</span><i aria-hidden="true"><s style="--w:${Math.max(b[1] / max * 100, b[1] ? 1.5 : 0).toFixed(1)}%"></s></i><b>${b[1].toLocaleString('en-CA')}</b></li>`).join('')}</ul></div>
        <p class="wk-note">From Meta Ads Manager. Inquiries are conversations started.</p></div>`;
    };
    const caseDetail = id => {
      const k = CASES[id]; if (!k) return '';
      return `<section class="wk-dlg-p wk-dlg-case"><h3>Meta Ads case study</h3><p class="wk-dlg-per">${esc(k.period)}</p>
        <dl class="wk-case-stats">${k.stats.map(s => `<div><dt>${esc(s[1])}</dt><dd>${esc(s[0])}</dd></div>`).join('')}</dl>
        <div class="wk-car3">${[['The challenge', k.challenge], ['Our approach', k.approach], ['The result', k.result]].map(x => `<div><h4>${x[0]}</h4><p>${esc(x[1])}</p></div>`).join('')}</div>
        <p class="wk-dlg-sub">${esc(k.bars[0])}</p><table class="wk-tbl"><thead><tr><th scope="col">Campaign</th><th scope="col">Inquiries</th></tr></thead><tbody>${k.bars[1].map(b => `<tr><td>${esc(b[0])}</td><td>${b[1].toLocaleString('en-CA')}</td></tr>`).join('')}</tbody></table>
        <p class="wk-note">${esc(INQ_NOTE)}${k.note ? ' ' + esc(k.note) : ''}</p></section>`;
    };


    /* ---------- Markup helpers ---------- */
    const illu = (t) => `<span class="wk-illu">${esc(t || 'Illustrative')}</span>`;
    const tagsHTML = p => (p.tags || []).length ? `<ul class="wk-tags" aria-label="Services">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '';
    const metricHTML = p => p.metric ? `<p class="wk-metric"><b>${esc(p.metric[0])}</b> <span>${esc(p.metric[1])}</span></p>` : '';
    const flowHTML = (steps, armed) => `<ol class="wk-flow${steps.length > 3 ? ' is-4' : ''}${armed ? ' is-armed' : ''}"${armed ? ' data-wkflow=""' : ''} aria-label="How it works">${steps.map((s, i) => `<li><span class="wk-fn" aria-hidden="true">${i + 1}</span><span class="wk-fl">${esc(s)}</span></li>`).join('')}</ol>`;
    const ARM = hasIO && !RM;
    const noteHTML = c => PREVIEW ? `<div class="wk-pv">${c.asset ? `<p><b>Asset needed.</b> ${esc(c.asset)}</p>` : ''}${c.verify ? `<p><b>Verify before launch.</b> ${esc(c.verify)}</p>` : ''}</div>` : '';
    const logoHTML = c => {
      const r = logo(nameOf(c.id));
      return r.logo ? `<span class="wk-logo${r.logoDark ? ' is-dark' : ''}"${r.bg ? ` style="background:${r.bg};border-color:${r.bg}"` : ''}><img src="${r.logo}" alt="${esc(nameOf(c.id))} logo" decoding="async" loading="lazy"></span>` : '';
    };
    const headHTML = (c, extra) => `<header class="wk-c-head">${logoHTML(c)}<div class="wk-c-id"><p class="wk-c-ind">${esc(c.ind)}</p><h3 id="wk-h-${c.id}">${esc(nameOf(c.id))}</h3></div>${extra || ''}</header>`;
    const csBtn = c => `<button class="wk-cs" data-cs="${c.id}" type="button" aria-haspopup="dialog">Explore Case Study<span class="sr-only">: ${esc(nameOf(c.id))}</span><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>`;
    const tabsHTML = (key, items, label) => `<div class="wk-tabs" role="tablist" aria-label="${esc(label)}">${items.map((t, i) => `<button class="wk-tab" role="tab" type="button" id="wk-tab-${key}-${i}" aria-controls="wk-tp-${key}-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"${t[1] ? ` data-proj="${t[1]}"` : ''}>${esc(t[0])}</button>`).join('')}</div>`;
    const panelAttrs = (key, i) => `class="wk-tp${i === 0 ? ' is-active' : ''}" role="tabpanel" id="wk-tp-${key}-${i}" aria-labelledby="wk-tab-${key}-${i}" tabindex="0"`;
    const lines = n => '<i></i>'.repeat(n);

    /* ---------- TNC visuals (four separate systems) ---------- */
    const TNC_VIS = {
      'tnc-ai': p => `<div class="wk-vis wk-vis-ai"><div class="wk-shot"><img src="${IMG.tnc}" alt="${esc(p.alt || 'TNC Immigration website')}" width="794" height="429" loading="lazy" decoding="async"></div>
        <div class="wk-chat" aria-hidden="true"><div class="wk-panel-top"><b>Mira</b>${illu()}</div><span class="wk-bub u"></span><span class="wk-bub a"></span><span class="wk-bub a s"></span><span class="wk-lead"><i></i>Lead captured</span></div></div>`,
      'tnc-portal': () => `<div class="wk-vis wk-vis-portal" aria-hidden="true"><div class="wk-pane"><div class="wk-panel-top"><b>Staff back office</b>${illu()}</div>${[0, 1, 2].map(i => `<div class="wk-prow${i === 1 ? ' is-up' : ''}"><span>${lines(1)}</span><em>${i === 1 ? 'Updated' : 'Status'}</em></div>`).join('')}</div>
        <div class="wk-pipe"><i></i></div><div class="wk-pane"><div class="wk-panel-top"><b>Client view</b><span class="wk-ro">Read-only</span></div><ol class="wk-track">${[0, 1, 2, 3].map(i => `<li class="${i < 2 ? 'is-done' : i === 2 ? 'is-now' : ''}"><i></i><span></span></li>`).join('')}</ol></div></div>`,
      'tnc-calc': () => `<div class="wk-vis wk-vis-calc"><div class="wk-calc-chips" role="group" aria-label="Choose a calculator">${CALCS.map((c, i) => `<button type="button" data-calc="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`).join('')}</div>
        <div class="wk-calc"><p class="wk-calc-h" aria-live="polite"><b data-calc-name="">${CALCS[0]}</b> ${illu()}</p><div class="wk-calc-io" aria-hidden="true"><div class="wk-ci">${'<span></span>'.repeat(3)}</div><div class="wk-cg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg></div><div class="wk-cr"><span class="wk-cr-bar"><i></i></span><span class="wk-cr-l"></span></div></div>
        <p class="wk-note">Illustrative. Nothing is calculated on this page.</p></div></div>`,
      'tnc-backup': () => `<div class="wk-vis wk-vis-bk" aria-hidden="true"><div class="wk-bk-n"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 7l5-3 4 3-5 3zM12 7l4-3 5 3-5 3zM3 13l4-3 5 3-5 3zM12 13l4-3 5 3-5 3zM7 17.5l5 3 5-3"/></svg><b>Dropbox</b><small>Source files</small></div>
        <div class="wk-bk-line"><i></i><i></i><i></i></div><div class="wk-bk-n wk-bk-mid"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M20 12a8 8 0 01-14.3 4.9M4 12a8 8 0 0114.3-4.9"/><path d="M18.5 3v4.2h-4.2M5.5 21v-4.2h4.2"/></svg><b>Backup process</b><small>Configured by us</small></div>
        <div class="wk-bk-line"><i></i><i></i><i></i></div><div class="wk-bk-n"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/></svg><b>Wasabi</b><small>Off-site storage</small></div>
        <p class="wk-bk-cad"><i></i>Maintained monthly</p></div>`
    };

    function tncCard(c) {
      const ps = projOf(c.id);
      const panels = ps.map((p, i) => `<div ${panelAttrs('tnc', i)}>
        <div class="wk-tp-grid"><div class="wk-tp-copy"><p class="wk-kind">${esc(p.kind)}</p><p class="wk-desc">${esc(p.desc)}</p>${metricHTML(p)}${tagsHTML(p)}</div>${TNC_VIS[p.id] ? TNC_VIS[p.id](p) : ''}</div>
        ${flowHTML(TNC_FLOW[p.id] || [], ARM)}</div>`).join('');
      return `${headHTML(c, `<p class="wk-c-count">${ps.length} separate projects</p>`)}
        ${tabsHTML('tnc', ps.map(p => [p.kind, p.id]), 'TNC Immigration projects')}
        <div class="wk-tps">${panels}</div>
        <div class="wk-c-foot"><p class="wk-sep">Four separate systems built for one client.</p>${csBtn(c)}</div>`;
    }

    /* ---------- Visual blocks for the other clients ---------- */
    const VIS = {
      zoom: c => `<div class="wk-zoom" data-zoom="${c.id}"><div class="wk-zoom-view"><img class="wk-zoom-img" src="${IMG[c.img]}" alt="${esc(projOf(c.id)[0].alt || nameOf(c.id) + ' website')}" width="794" height="429" loading="lazy" decoding="async"></div>
        <div class="wk-zoom-steps" role="group" aria-label="Explore the ${esc(nameOf(c.id))} website">${c.steps.map((s, i) => `<button type="button" data-step="${i}" aria-pressed="${i === 0}"><span aria-hidden="true">${i + 1}</span>${esc(s[0])}</button>`).join('')}</div>
        <p class="wk-zoom-cap" aria-live="polite">${esc(c.steps[0][4])}</p></div>`,
      carousel: c => {
        const S = [['Instagram strategy', 'k'], ['Carousel series', 'r'], ['Meta ad copy', 'w'], ['Compliance-aware messaging', 'k']];
        return `<div class="wk-car" data-car="" aria-roledescription="carousel" aria-label="${esc(nameOf(c.id))} content, illustrative layouts" tabindex="0">
        <div class="wk-car-view"><div class="wk-car-track">${S.map((s, i) => `<div class="wk-slide is-${s[1]}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${S.length}: ${esc(s[0])}"${i ? ' aria-hidden="true"' : ''}><span class="wk-sl-n" aria-hidden="true">0${i + 1} / 0${S.length}</span><b>${esc(s[0])}</b><span class="wk-sl-l" aria-hidden="true">${lines(3)}</span><span class="wk-sl-bar" aria-hidden="true"></span></div>`).join('')}</div></div>
        <div class="wk-car-ctl"><button class="wk-car-b" type="button" data-car-go="-1" aria-label="Previous slide"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg></button>
        <div class="wk-car-dots">${S.map((s, i) => `<button type="button" data-car-to="${i}" aria-label="Show slide ${i + 1}" aria-current="${i === 0}"></button>`).join('')}</div>
        <button class="wk-car-b" type="button" data-car-go="1" aria-label="Next slide"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg></button></div>
        <p class="wk-note">Illustrative layouts in the client’s red, black and white.</p></div>`;
      },
      case: c => caseVis(c.id),
      flow: c => `<div class="wk-vis-flow" aria-hidden="true"><span class="wk-orb o1"></span><span class="wk-orb o2"></span><span class="wk-orb o3"></span><span class="wk-orb o4"></span><span class="wk-orb o5"></span><span class="wk-funnel"><i></i><i></i><i></i></span>${illu()}</div>`,
      device: () => `<div class="wk-dev" data-mode="desktop"><div class="wk-seg" role="group" aria-label="Preview size"><button type="button" data-mode="desktop" aria-pressed="true">Desktop</button><button type="button" data-mode="mobile" aria-pressed="false">Mobile</button></div>
        <div class="wk-dev-stage" aria-hidden="true"><div class="wk-dev-f wk-dev-d"><div class="wk-wf-nav"><i></i><span>${lines(4)}</span></div><div class="wk-wf-hero"><span>${lines(2)}</span><em></em></div><div class="wk-wf-cards">${'<span></span>'.repeat(3)}</div></div>
        <div class="wk-dev-f wk-dev-m"><div class="wk-wf-nav"><i></i><b></b></div><div class="wk-wf-hero"><span>${lines(3)}</span><em></em></div><div class="wk-wf-cards">${'<span></span>'.repeat(2)}</div></div>
        <div class="wk-form"><p>Patient intake form</p>${['Personal details', 'Medical history', 'Consent and signature'].map(f => `<span class="wk-fld"><small>${f}</small><i></i></span>`).join('')}<em>Submit</em></div></div>
        <p class="wk-note">Illustrative layout. No data is collected here.</p></div>`,
      pages: () => `<div class="wk-pages" data-pg="0"><div class="wk-seg" role="group" aria-label="Preview page">${['Website', 'Blog', 'Consent form'].map((t, i) => `<button type="button" data-pg="${i}" aria-pressed="${i === 0}">${t}</button>`).join('')}</div>
        <div class="wk-pages-stage" aria-hidden="true"><div class="wk-pg is-active"><div class="wk-wf-nav"><i></i><span>${lines(4)}</span></div><div class="wk-wf-hero is-split"><span>${lines(3)}</span><em></em><b></b></div></div>
        <div class="wk-pg"><div class="wk-wf-nav"><i></i><span>${lines(4)}</span></div><div class="wk-blog">${'<span><b></b><i></i><i></i></span>'.repeat(3)}</div></div>
        <div class="wk-pg wk-consent"><p>Consent form</p>${lines(4)}<span class="wk-chk"><b></b><i></i></span><span class="wk-sig"><i></i><small>Signature</small></span></div></div>
        <p class="wk-note">Illustrative layouts.</p></div>`,
      sitemap: () => `<div class="wk-map"><div class="wk-map-root" aria-hidden="true"><b>Website</b><span>18 pages</span></div><ol class="wk-map-grid" aria-label="18-page website. Page names are not shown.">${Array.from({ length: 18 }, (x, i) => `<li style="--i:${i}"><span class="sr-only">Page </span>${String(i + 1).padStart(2, '0')}</li>`).join('')}</ol>
        <p class="wk-map-kit"><i aria-hidden="true"></i>Brand kit</p><p class="wk-note">Illustrative site structure. Page names are not shown.</p></div>`,
      s2: () => {
        const T = ['Branding', 'Website', 'Social'];
        return `<div class="wk-s2">${tabsHTML('s2', T.map(t => [t]), 'S2 Mortgage Group work')}
        <div class="wk-tps"><div ${panelAttrs('s2', 0)}><div class="wk-kit" aria-hidden="true"><span class="k-logo"><b></b></span><span class="k-col"><i></i><i></i><i></i><i></i></span><span class="k-type"><b>Aa</b><i></i><i></i></span><span class="k-tpl"><i></i><i></i></span></div><p class="wk-note">Brand kit: logo, colours, typography and templates. Illustrative.</p></div>
        <div ${panelAttrs('s2', 1)}><div class="wk-browser" aria-hidden="true"><div class="wk-chrome"><i></i><i></i><i></i></div><div class="wk-wf-nav"><i></i><span>${lines(4)}</span></div><div class="wk-wf-hero is-split"><span>${lines(3)}</span><em></em><b></b></div></div><p class="wk-note">Website redesign. Illustrative layout.</p></div>
        <div ${panelAttrs('s2', 2)}><div class="wk-feed" aria-hidden="true">${Array.from({ length: 9 }, (x, i) => `<i class="f${i % 4}"></i>`).join('')}</div><p class="wk-note">Ongoing social content. Illustrative grid.</p></div></div></div>`;
      }
    };

    function clientCard(c) {
      if (c.vis === 'tnc') return tncCard(c);
      const p = projOf(c.id)[0];
      const flow = c.flow && c.vis !== 'zoom' ? flowHTML(c.flow, ARM) : '';
      return `<div class="wk-c-media">${VIS[c.vis] ? VIS[c.vis](c) : ''}</div>
        <div class="wk-c-body">${headHTML(c)}<p class="wk-kind">${esc(p.kind)}</p><p class="wk-desc">${esc(p.desc)}</p>${CASES[c.id] ? '' : metricHTML(p)}${flow}${tagsHTML(p)}
        <div class="wk-c-foot">${csBtn(c)}</div></div>`;
    }

    const grid = $('wkGrid');
    function renderGrid() {
      grid.innerHTML = CLIENTS.filter(c => CASES[c.id]).map(c => `<article class="wk-c wk-c--${c.size} wk-rv" id="wk-c-${c.id}" data-client="${c.id}" aria-labelledby="wk-h-${c.id}">${clientCard(c)}${noteHTML(c)}</article>`).join('');
      wire();
    }

    /* ---------- Flows: one pass when they come into view, 650 ms per stage ---------- */
    const flowT = new WeakMap();
    function setFlow(el, n) { [...el.children].forEach((li, k) => { li.classList.toggle('is-on', k <= n); li.classList.toggle('is-now', k === n); }); }
    function playFlow(el) {
      clearTimeout(flowT.get(el));
      el.classList.remove('is-armed');
      if (RM || !live()) { setFlow(el, 99); return; }
      const n = el.children.length;
      let i = 0;
      setFlow(el, -1);
      el.dataset.running = 'true';
      const tick = () => {
        if (!live()) { setFlow(el, 99); el.dataset.running = 'false'; return; }
        setFlow(el, i++);
        if (i < n) flowT.set(el, setTimeout(tick, 650)); else el.dataset.running = 'false';
      };
      flowT.set(el, setTimeout(tick, 120));
    }
    const flowIO = hasIO ? new IntersectionObserver(es => es.forEach(e => {
      const el = e.target;
      if (e.isIntersecting && el.classList.contains('is-armed') && live() && el.offsetParent) { flowIO.unobserve(el); playFlow(el); }
      else if (!e.isIntersecting && el.dataset.running === 'true') { clearTimeout(flowT.get(el)); setFlow(el, 99); el.dataset.running = 'false'; }
    }), { threshold: 0.5 }) : null;

    /* ---------- Website tours on the genuine screenshots ---------- */
    const tours = new WeakMap();
    function zoomTo(z, i, user) {
      const c = byId[z.dataset.zoom], s = c.steps[i], img = z.querySelector('.wk-zoom-img');
      img.style.transformOrigin = `${s[1]}% ${s[2]}%`;
      img.style.transform = s[3] === 1 ? '' : `scale(${s[3]})`;
      z.querySelectorAll('[data-step]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.step === i)));
      z.querySelector('.wk-zoom-cap').textContent = s[4];
      z.classList.toggle('is-zoomed', s[3] !== 1);
      if (user) { clearTimeout(tours.get(z)); tours.set(z, 'done'); }
    }
    function tour(z) {
      if (RM || tours.get(z) || !live()) return;
      const n = byId[z.dataset.zoom].steps.length;
      let i = 1;
      const tick = () => {
        if (!live() || tours.get(z) === 'done') return;
        if (i < n) { zoomTo(z, i++); tours.set(z, setTimeout(tick, 1300)); } else { zoomTo(z, 0); tours.set(z, 'done'); }
      };
      tours.set(z, setTimeout(tick, 500));
    }
    const zoomIO = hasIO ? new IntersectionObserver(es => es.forEach(e => {
      const z = e.target;
      if (e.isIntersecting && live()) { zoomIO.unobserve(z); tour(z); }
    }), { threshold: 0.6 }) : null;
    const stopTours = () => qa('[data-zoom]').forEach(z => { const t = tours.get(z); if (t && t !== 'done') { clearTimeout(t); tours.delete(z); zoomTo(z, 0); if (zoomIO) zoomIO.observe(z); } });

    /* ---------- Reveals ---------- */
    const rvIO = hasIO && !RM ? new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && isOpen()) { e.target.classList.add('wk-shown'); rvIO.unobserve(e.target); }
    }), { threshold: 0.12 }) : null;
    const mapIO = hasIO && !RM ? new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && live()) { e.target.classList.add('is-play'); mapIO.unobserve(e.target); }
    }), { threshold: 0.5 }) : null;

    function wire() {
      qa('.wk-rv').forEach(el => { if (rvIO) rvIO.observe(el); else el.classList.add('wk-shown'); });
      qa('.wk-map').forEach(el => { if (mapIO) mapIO.observe(el); else el.classList.add('is-play'); });
      qa('.wk-grid [data-wkflow]').forEach(el => { if (flowIO) flowIO.observe(el); else setFlow(el, 99); });
      qa('[data-zoom]').forEach(z => { if (zoomIO) zoomIO.observe(z); });
    }

    /* ---------- Tabs (TNC projects, S2 work areas) ---------- */
    function selectTab(tab, focus) {
      const list = tab.closest('[role="tablist"]');
      [...list.querySelectorAll('[role="tab"]')].forEach(t => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const pn = document.getElementById(t.getAttribute('aria-controls'));
        if (pn) pn.classList.toggle('is-active', on);
      });
      if (focus) tab.focus();
      const pn = document.getElementById(tab.getAttribute('aria-controls'));
      const fl = pn && pn.querySelector('.wk-flow');
      if (fl && !RM) { if (flowIO) flowIO.unobserve(fl); playFlow(fl); }
    }

    /* ---------- Carousel (manual only, no autoplay) ---------- */
    function carGo(car, n) {
      const slides = [...car.querySelectorAll('.wk-slide')];
      const i = (n + slides.length) % slides.length;
      car.dataset.i = i;
      car.querySelector('.wk-car-track').style.transform = `translateX(${-i * 100}%)`;
      slides.forEach((s, k) => { if (k === i) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true'); });
      car.querySelectorAll('[data-car-to]').forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
    }

    /* ---------- One delegated handler for every card interaction ---------- */
    grid.addEventListener('click', e => {
      const t = e.target;
      let b;
      if ((b = t.closest('[role="tab"]'))) { selectTab(b, false); return; }
      if ((b = t.closest('[data-cs]'))) { openCase(b.dataset.cs, b); return; }
      if ((b = t.closest('[data-step]'))) { zoomTo(b.closest('[data-zoom]'), +b.dataset.step, true); return; }
      if ((b = t.closest('[data-car-go]'))) { const car = b.closest('[data-car]'); carGo(car, (+car.dataset.i || 0) + +b.dataset.carGo); return; }
      if ((b = t.closest('[data-car-to]'))) { carGo(b.closest('[data-car]'), +b.dataset.carTo); return; }
      if ((b = t.closest('.wk-dev [data-mode]'))) {
        const d = b.closest('.wk-dev'); d.dataset.mode = b.dataset.mode;
        d.querySelectorAll('[data-mode][aria-pressed]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); return;
      }
      if ((b = t.closest('.wk-pages button[data-pg]'))) {
        const w = b.closest('.wk-pages'), i = +b.dataset.pg; w.dataset.pg = i;
        w.querySelectorAll('button[data-pg]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        w.querySelectorAll('.wk-pg').forEach((pg, k) => pg.classList.toggle('is-active', k === i)); return;
      }
      if ((b = t.closest('[data-calc]'))) {
        const w = b.closest('.wk-vis-calc');
        w.querySelectorAll('[data-calc]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        w.querySelector('[data-calc-name]').textContent = b.dataset.calc;
        const io = w.querySelector('.wk-calc-io');
        io.classList.remove('is-run'); void io.offsetWidth; if (!RM) io.classList.add('is-run');
      }
    });
    grid.addEventListener('keydown', e => {
      const tab = e.target.closest('[role="tab"]');
      if (tab) {
        const tabs = [...tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]')], i = tabs.indexOf(tab);
        const k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (k === undefined) return;
        e.preventDefault(); selectTab(tabs[(k + tabs.length) % tabs.length], true); return;
      }
      const car = e.target.closest('[data-car]');
      if (car && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && e.target === car) { e.preventDefault(); carGo(car, (+car.dataset.i || 0) + (e.key === 'ArrowRight' ? 1 : -1)); }
    });
    let swipe = null;
    grid.addEventListener('pointerdown', e => { const v = e.target.closest('.wk-car-view'); if (v) swipe = { car: v.closest('[data-car]'), x: e.clientX }; });
    addEventListener('pointerup', e => {
      if (!swipe) return;
      const dx = e.clientX - swipe.x;
      if (Math.abs(dx) > 40) carGo(swipe.car, (+swipe.car.dataset.i || 0) + (dx < 0 ? 1 : -1));
      swipe = null;
    });

    /* The filter bar and search were removed with the portfolio grid; the grid now holds only the Meta Ads case studies. */
    function apply() {}
    const placeInd = () => {}, moreHint = () => {};

    /* ---------- Hero: devices and panels enter in sequence ---------- */
    const stack = $('wkStack');
    const heroIn = () => { if (isOpen()) stack.classList.add('is-in'); };
    if (RM || !hasIO) stack.classList.add('is-in', 'is-static');
    else new IntersectionObserver(es => { if (es[0].isIntersecting) heroIn(); }, { threshold: 0.25 }).observe(stack);

    /* ---------- Case study dialog: Escape, close buttons, backdrop, scroll lock and focus return ---------- */
    const dlg = $('wkDlg');
    let opener = null, returnFocus = true;
    function caseHTML(c) {
      const ps = projOf(c.id);
      return ps.map(p => {
        const fl = flowOf(c, p);
        return `<section class="wk-dlg-p"><h3>${esc(p.kind)}</h3><p>${esc(p.desc)}</p>${metricHTML(p)}${tagsHTML(p)}${fl ? `<p class="wk-dlg-sub">How it works</p>${flowHTML(fl, false)}` : ''}</section>`;
      }).join('') + caseDetail(c.id) + (ps.length > 1 ? `<p class="wk-sep">These are ${ps.length} separate systems, each built and run on its own.</p>` : '') + noteHTML(c);
    }
    function openCase(id, btn) {
      const c = byId[id];
      if (!c || !isOpen()) return;
      $('wkDlgKicker').textContent = c.ind;
      $('wkDlgTitle').textContent = nameOf(id);
      if ($('wkDlgBody')) $('wkDlgBody').innerHTML = caseHTML(c);
      opener = btn; returnFocus = true;
      root.classList.add('wk-lock');
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
      dlg.querySelector('.wk-dlg-x').focus();
      dlg.querySelector('.wk-dlg-in').scrollTop = 0;
    }
    function closeCase(ret) {
      returnFocus = ret !== false;
      if (typeof dlg.close === 'function' && dlg.open) dlg.close(); else { dlg.removeAttribute('open'); onClose(); }
    }
    function onClose() {
      root.classList.remove('wk-lock');
      if (returnFocus && opener && isOpen() && document.contains(opener)) opener.focus();
      opener = null;
    }
    dlg.addEventListener('close', onClose);
    dlg.addEventListener('click', e => {
      if (e.target === dlg || e.target.closest('[data-close]')) closeCase(true);
      else if (e.target.closest('a[href^="/"], a[href^="/"]')) closeCase(false);
    });
    dlg.addEventListener('keydown', e => { if (e.key === 'Escape' && typeof dlg.showModal !== 'function') closeCase(true); });

    /* ---------- Social media we manage: three rows that scroll on their own (pause button, hover, focus, reduced motion) ---------- */
    /* Instagram profiles. Fields: h handle, n display name, bio, cl client name for the logo (approved logos only),
       v verified tick (only where seen on the profile), st [posts, followers, following, as-of date] shown live only when st_ok,
       guess: name taken from the handle (preview note). Photos and post tiles come only from the client's own account. */
    const SOCIAL = [
      ['Immigration', [
        { h:'commune.oneimmigration', n:'Commune One Immigration', bio:'Immigration consultancy' },
        { h:'tncimmigration', n:'TNC Immigration', bio:'Team of RCICs in Surrey, Kelowna and Mississauga', cl:'TNC Immigration', v:true, st:['2,282', '195K', '84', 'December 9, 2026'] },
        { h:'tnc.mississauga', n:'TNC Immigration Mississauga', bio:'Immigration consultancy, Mississauga', cl:'TNC Immigration' },
        { h:'tnc.surrey', n:'TNC Immigration Surrey', bio:'Immigration consultancy, Surrey', cl:'TNC Immigration' },
        { h:'campus_destination', n:'Campus Destination', bio:'Education and study abroad consulting', cl:'Campus Destination' },
        { h:'destination_gateway_immg', n:'Destination Gateway Immigration', bio:'Immigration consultancy, Surrey' },
        { h:'pointbimmigration', n:'Point B Immigration', bio:'Immigration consultancy, Mississauga', cl:'Point B Immigration' },
        { h:'karnal_consultancy', n:'Karnal Consultancy', bio:'Immigration consultancy', guess:true },
        { h:'icc_immigration', n:'ICC Immigration', bio:'Immigration consultancy' },
        { h:'sand2snow_immigration', n:'Sand2Snow Immigration', bio:'Immigration consultancy', guess:true }]],
      ['Restaurants', [
        { h:'chillichopsticks_kitchener', n:'Chilli N Chopsticks', bio:'Restaurant, Kitchener' },
        { h:'firki_restaurant', n:'Firki Restaurant', bio:'Restaurant', guess:true },
        { h:'ik_bar_mississauga', n:'IK Bar', bio:'Restaurant and bar, Mississauga', cl:'IK Bar' },
        { h:'shake_and_grill', n:'Shake and Grill', bio:'Restaurant', guess:true },
        { h:'jeeratrulyindian', n:'Jeera Truly Indian', bio:'Indian restaurant' }]],
      ['More industries', [
        { h:'citysouth_dental', n:'City South Dental', bio:'Dental clinic, Brampton' },
        { h:'deeslanguagelounge', n:'Dee’s Language Lounge', bio:'French language school, Brampton', cl:'Dee’s Language Lounge' },
        { h:'deestouchh', n:'Dee’s Touchh', bio:'Permanent makeup studio', cl:'Dee’s Touchh' },
        { h:'rankease.ca', n:'Rankease', bio:'Local SEO software', cl:'Rankease' },
        { h:'malangmississauga', n:'Malang', bio:'Mississauga', guess:true }]]
    ];
    const IG_LOGOS = {"chillichopsticks_kitchener": "/assets/img/social-chillichopsticks-kitchener.webp", "citysouth_dental": "/assets/img/social-citysouth-dental.webp", "destination_gateway_immg": "/assets/img/social-destination-gateway-immg.webp", "firki_restaurant": "/assets/img/social-firki-restaurant.webp", "icc_immigration": "/assets/img/social-icc-immigration.webp", "jeeratrulyindian": "/assets/img/social-jeeratrulyindian.webp", "karnal_consultancy": "/assets/img/social-karnal-consultancy.webp", "malangmississauga": "/assets/img/social-malangmississauga.webp", "sand2snow_immigration": "/assets/img/social-sand2snow-immigration.webp", "shake_and_grill": "/assets/img/social-shake-and-grill.webp"};
    const IG = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
    const TICK = '<svg class="wk-ig-tick" viewBox="0 0 24 24" aria-hidden="true"><path fill="#0095F6" d="M12 1.5l2.6 1.9 3.2-.1 1 3.1 2.6 1.9-1 3.1 1 3.1-2.6 1.9-1 3.1-3.2-.1L12 22.5l-2.6-1.9-3.2.1-1-3.1-2.6-1.9 1-3.1-1-3.1 2.6-1.9 1-3.1 3.2.1z"/><path fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7.8 12.2l2.8 2.8 5.6-5.8"/></svg>';
    const igAv = x => {
      if (IG_LOGOS[x.h]) return `<img src="${IG_LOGOS[x.h]}" alt="" width="64" height="64" loading="lazy" decoding="async">`;
      const l = x.cl ? logo(x.cl) : {};
      return l.logo ? `<img src="${l.logo}" alt="" width="64" height="64" loading="lazy" decoding="async"${l.bg ? ` style="background:${l.bg}"` : ''}>` : esc(x.n.replace(/[^a-z0-9]/gi, '').slice(0, 1).toUpperCase());
    };
    const igCard = (x, dup) => {
      const showSt = x.st && (x.st_ok || PREVIEW);
      const notes = PREVIEW && !dup ? [!x.cl && !IG_LOGOS[x.h] && 'profile photo', !x.st && 'post and follower counts', x.st && !x.st_ok && `approval to show these counts (as of ${x.st[3]})`, x.guess && 'confirm the name (taken from the handle)'].filter(Boolean) : [];
      return `<li${dup ? ' aria-hidden="true"' : ''}><a class="wk-ig" href="https://www.instagram.com/${encodeURIComponent(x.h).replace(/%2E/g, '.')}/" target="_blank" rel="noopener"${dup ? ' tabindex="-1"' : ''}>
        <span class="wk-ig-top"><b class="wk-ig-h">${esc(x.h)}</b>${x.v ? TICK + (dup ? '' : '<span class="sr-only"> (verified)</span>') : ''}<span class="wk-ig-more" aria-hidden="true">•••</span></span>
        <span class="wk-ig-head"><span class="wk-ig-ring" aria-hidden="true"><span class="wk-ig-av${IG_LOGOS[x.h] || (x.cl && (logo(x.cl).bg || logo(x.cl).logoDark)) ? ' is-full' : ''}">${igAv(x)}</span></span>
          <span class="wk-ig-who"><b class="wk-ig-n">${esc(x.n)}</b>${showSt ? `<span class="wk-ig-st"><span><b>${esc(x.st[0])}</b> posts</span><span><b>${esc(x.st[1])}</b> followers</span><span><b>${esc(x.st[2])}</b> following</span></span>` : '<span class="wk-ig-cat">Instagram</span>'}</span></span>
        <span class="wk-ig-bio">${esc(x.bio)}</span>
        <span class="wk-ig-btns"><span class="wk-ig-view">View Profile</span><span class="wk-ig-ic">${IG}</span></span>${dup ? '' : '<span class="sr-only"> on Instagram (opens in a new tab)</span>'}
        ${notes.length ? `<span class="wk-ig-pv">To add: ${esc(notes.join(', '))}</span>` : ''}</a></li>`;
    };
    const socRows = $('wkSocRows'), socBtn = $('wkSocPause');
    const renderSocial = () => { if (socRows) socRows.innerHTML = SOCIAL.map(([lab, list], r) => `<div class="wk-soc-row${r % 2 ? ' is-rev' : ''}" role="group" aria-label="${esc(lab)} profiles"><p class="wk-soc-lab">${esc(lab)} <span>${list.length}</span></p>
        <div class="wk-mq"><ul class="wk-mq-track" style="--n:${list.length}">${list.map(x => igCard(x, false)).join('')}${list.map(x => igCard(x, true)).join('')}</ul></div></div>`).join(''); };
    if (socRows) {
      renderSocial();
      const soc = $('wkSocial');
      let userPaused = false, seen = false;
      const sync = () => soc.classList.toggle('is-paused', userPaused || !seen || !live());
      socBtn.addEventListener('click', () => {
        userPaused = !userPaused;
        socBtn.setAttribute('aria-pressed', String(userPaused));
        socBtn.querySelector('span').textContent = userPaused ? 'Play' : 'Pause';
        sync();
      });
      if (hasIO) new IntersectionObserver(es => { seen = es[0].isIntersecting; sync(); }).observe(soc); else seen = true;
      document.addEventListener('visibilitychange', sync);
      addEventListener('hashchange', () => requestAnimationFrame(sync));
      sync();
    }

    /* ---------- Websites we built ---------- */
    const SITES = [
      ['tncimmigration.com', 'TNC Immigration', 'Immigration'], ['destinationgateway.ca', 'Destination Gateway Immigration', 'Immigration'],
      ['vancouverfilmmaker.ca', 'Vancouver Filmmaker', 'Film and video education'], ['unnaggi.ca', 'Unnaggi Films', 'Video production'],
      ['s2mortgage.ca', 'S2 Mortgage Group', 'Mortgage'],
      ['toplandexpress.com', 'Topland Express', 'Freight and logistics'], ['campusdestination.com', 'Campus Destination', 'Education consulting'], ['chillichopsticks.ca', 'Chilli N Chopsticks', 'Restaurant'],
      ['citysouthdental.ca', 'City South Dental', 'Dental'], ['theduodental.ca', 'Duo Dental', 'Dental'], ['wallmountmasters.ca', 'Wallmount Masters', 'Home services'],
      ['aicsimmigration.com', 'AICS Immigration', 'Immigration'], ['insuredbyrishi.com', '', 'Insurance'], ['pointbimmigration.com', 'Point B Immigration', 'Immigration'],
      ['dreambeautysalon.ca', 'Dream Beauty', 'Beauty'], ['deeslanguagelounge.com', 'Dee’s Language Lounge', 'Language school'],
      ['communeoneimmigration.com', 'Commune One Immigration', 'Immigration'], ['iccimmigration.ca', 'ICC Immigration', 'Immigration'],
      ['argusimmigration.com', 'Argus Immigration', 'Immigration'], ['panpacificimmigration.ca', 'Panpacific Immigration', 'Immigration'],
      ['sand2snowimmigration.com', 'Sand2Snow Immigration', 'Immigration'], ['karnalconsultancy.com', 'Karnal Consultancy', 'Study visas and immigration'],
      ['careinsurance.ca', 'Care Insurance & Financial', 'Insurance'], ['stuccodecor.com', 'Stucco Décor', 'Architectural mouldings'],
      ['marshalldrywall.ca', 'Marshall Drywall', 'Drywall'], ['jb26plumbing.ca', 'JB26 Plumbing & Heating', 'Plumbing and heating'],
      ['promptplumbingltd.ca', 'Prompt Plumbing', 'Plumbing and heating'], ['shggroup.ca', 'SHG Group', 'Renovation and technical services'],
      ['anahatbuildingsupply.com', 'Anahat Custom Glass & Closets', 'Custom glass'], ['tdotgroup.com', 'TDOT Group', 'Group of companies'],
      ['valenteinf.com', 'Valente Infrastructure', 'Construction management'], ['tdotcivil.ca', 'TDOT Civil', 'Utility infrastructure'],
      ['tdotitsolutions.ca', 'TDOT IT Solutions', 'IT infrastructure'], ['scrsservices.com', 'SCRS', 'Onsite technology services'],
      ['theultimatehr.ca', 'Ultimate HR', 'Staffing and cleaning'], ['survivorsprotectiveservices.ca', 'Survivors Protective Services', 'Security'],
      ['lonewolfbar.ca', 'Lone Wolf Bar', 'Restaurant and bar'], ['azizifx.com', 'Azizi Forex Exchange', 'Currency exchange'],
      ['revon.ca', 'Revon', 'Health and beauty products'], ['shalomwellness.ca', 'Shalom Wellness', 'Wellness'],
      ['rankease.ca', 'Rankease', 'Local SEO software']
    ];
    const SITES_FIRST = 12;  /* cards shown before "Show all"; sites with a real screenshot or logo come first */
    /* Device mockups: genuine screenshots only (portfolio/sites/<domain>.webp). Until one exists the card shows the
       client's approved logo, or an initial when there is none. The preview view marks every card still waiting for one. */
    const SITE_SHOTS = {"aicsimmigration.com": "/assets/img/site-aicsimmigration-com.webp", "deeslanguagelounge.com": "/assets/img/site-deeslanguagelounge-com.webp", "destinationgateway.ca": "/assets/img/site-destinationgateway-ca.webp", "dreambeautysalon.ca": "/assets/img/site-dreambeautysalon-ca.webp", "insuredbyrishi.com": "/assets/img/site-insuredbyrishi-com.webp", "pointbimmigration.com": "/assets/img/site-pointbimmigration-com.webp", "s2mortgage.ca": "/assets/img/site-s2mortgage-ca.webp", "tncimmigration.com": "/assets/img/site-tncimmigration-com.webp", "vancouverfilmmaker.ca": "/assets/img/site-vancouverfilmmaker-ca.webp", "wallmountmasters.ca": "/assets/img/site-wallmountmasters-ca.webp"};
    const SITE_LOGO = { 'tncimmigration.com':'TNC Immigration', 'unnaggi.ca':'Unnaggi Films', 'campusdestination.com':'Campus Destination',
      'pointbimmigration.com':'Point B Immigration', 'dreambeautysalon.ca':'Dream Beauty', 'deeslanguagelounge.com':'Dee’s Language Lounge' };
    const SITE_AVATAR = { 'destinationgateway.ca':'destination_gateway_immg', 'chillichopsticks.ca':'chillichopsticks_kitchener', 'citysouthdental.ca':'citysouth_dental',
      'karnalconsultancy.com':'karnal_consultancy', 'iccimmigration.ca':'icc_immigration', 'sand2snowimmigration.com':'sand2snow_immigration' };
    const ARROW = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>';
    const siteVis = (d, n) => {
      const pv = PREVIEW && !SITE_SHOTS[d] ? '<span class="wk-site-pv">Screenshot needed</span>' : '';
      if (SITE_SHOTS[d]) return `<span class="wk-site-shot" aria-hidden="true"><img src="${SITE_SHOTS[d]}" alt="" width="960" height="600" loading="lazy" decoding="async"></span>`;
      const av = SITE_AVATAR[d] && IG_LOGOS[SITE_AVATAR[d]], l = SITE_LOGO[d] ? logo(SITE_LOGO[d]) : {};
      if (av) return `<span class="wk-site-shot is-logo" aria-hidden="true"><img class="is-sq" src="${av}" alt="" width="512" height="512" loading="lazy" decoding="async">${pv}</span>`;
      if (l.logo) return `<span class="wk-site-shot is-logo" aria-hidden="true"><img src="${l.logo}" alt="" loading="lazy" decoding="async"${l.bg ? ` style="background:${l.bg};padding:8px 12px;border-radius:10px"` : ''}>${pv}</span>`;
      return `<span class="wk-site-shot is-mono" aria-hidden="true"><span class="wk-site-ini">${esc((n || d).slice(0, 1).toUpperCase())}</span>${pv}</span>`;
    };
    const sitesEl = $('wkSites'), sitesMore = $('wkSitesMore');
    const visRank = d => SITE_SHOTS[d] ? 0 : (SITE_AVATAR[d] && IG_LOGOS[SITE_AVATAR[d]]) || SITE_LOGO[d] ? 1 : 2;
    SITES.sort((a, b) => visRank(a[0]) - visRank(b[0]));  /* stable: keeps the listed order within each group */
    const renderSites = () => { if (sitesEl) sitesEl.innerHTML = SITES.map(([d, n, ind], i) => `<li class="wk-rv${i >= SITES_FIRST ? ' wk-extra' : ''}" style="--i:${i % 4}"><a class="wk-site" href="https://${esc(d)}" target="_blank" rel="noopener"><span class="wk-site-bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(d)}</span></span>
      ${siteVis(d, n)}<span class="wk-site-body"><span class="wk-site-t"><b>${esc(n || d).replace(/\./g, '.<wbr>')}</b>${ind ? `<small>${esc(ind)}</small>` : ''}</span><span class="wk-site-go">Visit site<span class="sr-only"> ${esc(d)} (opens in a new tab)</span>${ARROW}</span></span></a></li>`).join(''); };
    renderSites();
    if (sitesMore && SITES.length > SITES_FIRST) {
      sitesMore.hidden = false;
      sitesMore.textContent = `Show all ${SITES.length} websites`;
      sitesMore.addEventListener('click', () => {
        sitesEl.classList.add('is-all');
        sitesMore.setAttribute('aria-expanded', 'true');
        sitesMore.hidden = true;
        sitesEl.querySelectorAll('.wk-extra.wk-rv').forEach(li => li.classList.add('wk-shown'));
        const first = sitesEl.children[SITES_FIRST];
        if (first) first.querySelector('a').focus();
      });
    }

    /* ---------- Page lifecycle ---------- */
    function onShow() {
      setTop();
      placeInd(true);
      moreHint();
      heroIn();
      if (hasIO && !RM && isOpen()) { qa('.wk-rv:not(.wk-shown)').forEach(el => { rvIO.unobserve(el); rvIO.observe(el); }); qa('.wk-grid [data-wkflow].is-armed').forEach(el => { flowIO.unobserve(el); flowIO.observe(el); }); qa('[data-zoom]').forEach(z => { if (!tours.get(z)) { zoomIO.unobserve(z); zoomIO.observe(z); } }); }
    }
    addEventListener('hashchange', () => requestAnimationFrame(() => { if (isOpen()) onShow(); else { if (dlg.open) closeCase(false); stopTours(); } }));
    addEventListener('resize', () => { setTop(); placeInd(true); moreHint(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) stopTours(); });
    const pv = $('previewToggle');
    if (pv) pv.addEventListener('click', () => setTimeout(() => { renderGrid(); apply(); renderSocial(); renderSites(); qa('#wkSites .wk-rv').forEach(el => el.classList.add('wk-shown')); }, 0));

    renderGrid();
    apply();
    onShow();
    }
  })();
  /* ================= Marketing Services dropdown, service pages, About and Contact (runs once) ================= */
  (function servicesModule() {
    const root = document.documentElement;
    root.classList.add('sv-js');
    const RM = reduce.matches;
    const hasIO = 'IntersectionObserver' in window;
    const pageOf = el => el.closest('[data-page]');
    const isOpenEl = el => { const p = pageOf(el); return !!p && p.classList.contains('active'); };
    const live = el => isOpenEl(el) && !document.hidden;

    /* ---------- Team. Add a photo path to "photo" when pictures are ready; the placeholder is used until then ---------- */
    /* Order set by Harssh (Dec 2026). An empty role shows only in the preview view, as "Role to be confirmed". */
    const TEAM = [
      { name:'Pranav Arora', role:'Director', photo:'' },
      { name:'Shubham Kumar', role:'', photo:'' },
      { name:'Deepanshu Bhardwaj', role:'Design Head', photo:'' },
      { name:'Pragun Batra', role:'Designer', photo:'' },
      { name:'Y. Koolwal', role:'Web Developer', photo:'' },
      { name:'Varnika Sharma', role:'Project Manager', photo:'' },
      { name:'Shubham Dhiman', role:'Software Developer', photo:'' },
      { name:'Kamalpreet Kaur', role:'App Developer', photo:'' }
    ];
    const initials = n => n.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();

    /* ---------- Header dropdowns: hover, click, keyboard, outside click. One open at a time. ---------- */
    const dds = [...document.querySelectorAll('.nav-dd')];
    const closeDd = dd => { dd.classList.remove('is-open'); dd.querySelector('.nav-dd-btn').setAttribute('aria-expanded', 'false'); };
    const canHover = matchMedia('(hover:hover) and (pointer:fine)');
    dds.forEach(dd => {
      const btn = dd.querySelector('.nav-dd-btn'), top = dd.querySelector('.nav-dd-link'), links = [...dd.querySelectorAll('.nav-dd-menu a')];
      let hoverT = null;
      const setOpen = (open, focusFirst) => {
        clearTimeout(hoverT);
        if (open) dds.forEach(o => { if (o !== dd) closeDd(o); });
        dd.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', String(open));
        if (open && focusFirst) links[0].focus();
      };
      btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
      dd.addEventListener('mouseenter', () => { if (canHover.matches) { clearTimeout(hoverT); hoverT = setTimeout(() => setOpen(true), 60); } });
      dd.addEventListener('mouseleave', () => { if (canHover.matches) { clearTimeout(hoverT); hoverT = setTimeout(() => setOpen(false), 160); } });
      dd.addEventListener('keydown', e => {
        const i = links.indexOf(document.activeElement);
        if (e.key === 'Escape' && dd.classList.contains('is-open')) { e.preventDefault(); e.stopPropagation(); setOpen(false); btn.focus(); return; }
        if ((e.target === btn || e.target === top) && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); setOpen(true); (e.key === 'ArrowDown' ? links[0] : links[links.length - 1]).focus(); return; }
        if (i < 0) return;
        const k = { ArrowDown: i + 1, ArrowUp: i - 1, ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: links.length - 1 }[e.key];
        if (k === undefined) return;
        e.preventDefault(); links[(k + links.length) % links.length].focus();
      });
      dd.addEventListener('focusout', e => { if (!dd.contains(e.relatedTarget)) setOpen(false); });
      document.addEventListener('click', e => { if (!dd.contains(e.target)) setOpen(false); });
      links.concat(top || []).forEach(a => a.addEventListener('click', () => setOpen(false)));
    });
    /* Mobile drawer groups */
    const dGroups = [...document.querySelectorAll('.drawer-dd')].map(g => ({ g, btn: g.querySelector('.drawer-dd-btn'), list: g.querySelector('.drawer-dd-list') }));
    dGroups.forEach(({ btn, list }) => btn.addEventListener('click', () => { const open = btn.getAttribute('aria-expanded') !== 'true'; btn.setAttribute('aria-expanded', String(open)); list.hidden = !open; }));
    /* The menu button now shows up to 1240px; close the drawer if the window grows past that */
    const burgerBtn = document.querySelector('.burger');
    matchMedia('(min-width:1241px)').addEventListener('change', m => { if (m.matches && burgerBtn && burgerBtn.getAttribute('aria-expanded') === 'true') burgerBtn.click(); });
    const parentOf = el => (el.dataset.parent || '').split(/\s+/).filter(Boolean);
    function markParent() {
      const slug = ((document.querySelector('[data-page].active') || { dataset: {} }).dataset.page) || 'home';
      dds.forEach(dd => { const on = parentOf(dd).includes(slug); dd.classList.toggle('is-current', on); dd.querySelector('.nav-dd-btn').classList.toggle('is-current', on); closeDd(dd); });
      dGroups.forEach(({ g, btn, list }) => {
        const on = parentOf(g).includes(slug);
        btn.classList.toggle('is-current', on);
        if (on && list.hidden) { btn.setAttribute('aria-expanded', 'true'); list.hidden = false; }
      });
    }

    /* ---------- Switchers: buttons that show one pane at a time ---------- */
    function pick(btn, focus) {
      const sw = btn.closest('[data-sv-switch]'), k = btn.dataset.svK;
      sw.dataset.on = k;
      sw.querySelectorAll('[data-sv-k]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      sw.querySelectorAll('[data-sv-p]').forEach(p => p.classList.toggle('is-on', p.dataset.svP === k));
      const cap = sw.querySelector('.sv-cap');
      if (cap && btn.dataset.cap) cap.textContent = btn.dataset.cap;
      if (focus) btn.focus();
    }
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-sv-switch] [data-sv-k]');
      if (b) { pick(b, false); return; }
      const r = e.target.closest('[data-sv-run]');
      if (r) runLead(r);
      const c = e.target.closest('[data-copy]');
      if (c) copy(c);
    });
    document.addEventListener('keydown', e => {
      const b = e.target.closest && e.target.closest('[data-sv-switch] [data-sv-k]');
      if (!b) return;
      const bs = [...b.parentElement.querySelectorAll('[data-sv-k]')], i = bs.indexOf(b);
      const k = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: bs.length - 1 }[e.key];
      if (k === undefined) return;
      e.preventDefault(); pick(bs[(k + bs.length) % bs.length], true);
    });

    /* ---------- Chains: stages light once when seen, 650 ms each ---------- */
    const timers = new WeakMap();
    function setChain(el, n) { [...el.children].forEach((li, k) => { li.classList.toggle('is-on', k <= n); li.classList.toggle('is-now', k === n); }); }
    function play(el, onStep) {
      clearTimeout(timers.get(el));
      el.classList.remove('is-armed');
      const n = el.children.length;
      if (RM || !live(el)) { setChain(el, n); el.dataset.running = 'false'; if (onStep) onStep(n - 1, true); return; }
      let i = 0;
      setChain(el, -1); el.dataset.running = 'true';
      const tick = () => {
        if (!live(el)) { setChain(el, n); el.dataset.running = 'false'; if (onStep) onStep(n - 1, true); return; }
        setChain(el, i); if (onStep) onStep(i, i === n - 1);
        i++;
        if (i < n) timers.set(el, setTimeout(tick, 650)); else el.dataset.running = 'false';
      };
      timers.set(el, setTimeout(tick, 120));
    }
    const chainIO = hasIO && !RM ? new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && live(e.target) && e.target.classList.contains('is-armed')) { chainIO.unobserve(e.target); play(e.target); }
    }), { threshold: 0.6 }) : null;
    document.querySelectorAll('[data-sv-chain]').forEach(el => { if (chainIO) { el.classList.add('is-armed'); chainIO.observe(el); } });
    function runLead(btn) {
      const el = $(btn.dataset.svRun), st = btn.closest('.sv-panel').querySelector('[data-sv-status]');
      if (chainIO) chainIO.unobserve(el);
      const labels = [...el.querySelectorAll('.sv-cl')].map(x => x.textContent);
      if (st) { st.textContent = 'Waiting'; st.classList.remove('is-done'); }
      play(el, (i, last) => { if (st) { st.textContent = labels[i]; st.classList.toggle('is-done', !!last); } });
    }

    /* ---------- Contact: copy phone or email ---------- */
    function copy(btn) {
      const v = btn.dataset.copy, out = $('ctCopied');
      if (!btn.dataset.label) btn.dataset.label = btn.textContent;
      const done = ok => {
        if (out) out.textContent = ok ? `Copied ${v}` : `Could not copy. ${v}`;
        if (ok) { btn.classList.add('is-done'); btn.textContent = 'Copied'; clearTimeout(btn._t); btn._t = setTimeout(() => { btn.classList.remove('is-done'); btn.textContent = btn.dataset.label; }, 1800); }
      };
      try { navigator.clipboard.writeText(v).then(() => done(true), () => done(false)); } catch (e) { done(false); }
    }

    /* ---------- Reveals ---------- */
    const rvIO = hasIO && !RM ? new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && isOpenEl(e.target)) { e.target.classList.add('sv-shown'); rvIO.unobserve(e.target); }
    }), { threshold: 0.1 }) : null;
    const wireRv = () => document.querySelectorAll('.sv-rv:not(.sv-shown)').forEach(el => { if (rvIO) { rvIO.unobserve(el); rvIO.observe(el); } else el.classList.add('sv-shown'); });

    /* ---------- Client work from RESULTS and WORK (approved only), and the team, rendered once data is ready ---------- */
    function renderData() {
      document.querySelectorAll('[data-sv-results]').forEach(box => {
        const want = box.dataset.svResults;
        const list = RESULTS.filter(r => show(r) && (want === '*' || want.split('|').includes(r.client)));
        box.innerHTML = list.map(r => `<div class="sv-rcard">${r.logo ? `<span class="sv-rlogo${r.logoDark ? ' is-dark' : ''}"><img src="${r.logo}" alt="${esc(r.client)} logo" loading="lazy" decoding="async"></span>` : ''}<b>${esc(r.metric)}</b><p>${esc(r.unit)}</p><small>${esc(r.client)}, ${esc(r.service)}</small></div>`).join('');
      });
      document.querySelectorAll('[data-sv-work]').forEach(box => {
        const ids = box.dataset.svWork.split(',').filter(Boolean);
        box.innerHTML = ids.map(id => WORK.find(w => w.id === id)).filter(Boolean).map(w => `<div class="sv-wcard"><small>${esc(w.kind)}</small><h3>${esc(w.name)}</h3><p>${esc(w.desc)}</p>${w.metric ? `<p class="sv-wm"><b>${esc(w.metric[0])}</b> ${esc(w.metric[1])}</p>` : ''}</div>`).join('');
      });
      const team = $('abTeam');
      if (team) team.innerHTML = TEAM.map(m => `<li class="ab-card sv-rv sv-shown"><div class="ab-ph">${m.photo ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}${m.role ? ', ' + esc(m.role) : ''}" loading="lazy" decoding="async">` : `<span class="ab-ini" aria-hidden="true">${esc(initials(m.name))}</span>${PREVIEW ? '<span class="ab-todo">Photo to be added</span>' : ''}`}</div><h3>${esc(m.name)}</h3>${m.role ? `<p>${esc(m.role)}</p>` : PREVIEW ? '<p class="ab-todo-role">Role to be confirmed</p>' : ''}</li>`).join('');
      const mos = $('abMosaic');
      if (mos) mos.innerHTML = TEAM.map((m, i) => `<span class="ab-tile t${i}">${m.photo ? `<img src="${esc(m.photo)}" alt="" loading="lazy" decoding="async">` : `<b>${esc(initials(m.name))}</b>`}</span>`).join('');
      const cnt = $('abCount');
      if (cnt) cnt.textContent = TEAM.length;
    }

    function onRoute() {
      markParent();
      wireRv();
      if (chainIO) document.querySelectorAll('[data-sv-chain].is-armed').forEach(el => { chainIO.unobserve(el); chainIO.observe(el); });
    }
    (window.queueMicrotask || (f => Promise.resolve().then(f)))(() => { renderData(); onRoute(); });
    addEventListener('hashchange', () => requestAnimationFrame(onRoute));
    const pv = $('previewToggle');
    if (pv) pv.addEventListener('click', () => setTimeout(renderData, 0));
  })();

  

  function renderClients() {
    const bento = $('clientsBento');
    if (bento) bento.innerHTML = CLIENT_GROUPS.map(g => {
      const names = g.clients.filter(([n, ok]) => PREVIEW || ok).map(([n]) => n);
      return `<article class="cgroup${g.big ? ' big' : ''}">
        ${g.count ? `<p class="cgroup-count">${esc(g.count)}</p>` : ''}
        <h3>${esc(g.name)}</h3>
        ${names.length ? `<ul class="cnames">${names.map(n=>`<li>${esc(n)}</li>`).join('')}</ul>` : `<p class="cgroup-hidden">Client names shown with their permission.</p>`}
      </article>`;
    }).join('');
    const names = CLIENT_STRIP.filter(([n, ok]) => PREVIEW || ok).map(([n]) => n);
    const item = (n, echo) => { const r = logoOf(n);
      return `<li${echo ? ' aria-hidden="true"' : ''}>${r.logo
        ? `<span class="strip-logo${r.logoDark ? ' is-dark' : ''}"${r.bg ? ` style="background:${r.bg};border-color:${r.bg}"` : ''}><img src="${r.logo}" alt="${echo ? '' : esc(n)}" decoding="async"></span>`
        : `<span class="strip-name">${esc(n)}</span>`}</li>`; };
    const one = names.map(n => item(n, false)).join(''), echo = names.map(n => item(n, true)).join('');
    const track = $('marqueeTrack');
    if (!track) return;
    track.innerHTML = one + echo + echo + echo;
    track.style.animationDuration = Math.max(60, names.length * 5) + 's';  /* same speed however many logos */
  }
  function renderAwards() {
    const sec = $('awards');
    if (!sec) return;
    const items = AWARDS.filter(show);
    sec.hidden = !items.length;
    if ($('awardsGrid')) $('awardsGrid').innerHTML = items.map(a => `<article class="award"><div><h3>${esc(a.title)}</h3><p>${esc(a.by)}</p></div></article>`).join('');
  }
  function renderPreview() {
    renderResults(); renderTestimonials(); renderClients(); renderAwards(); renderFaq();
    const tog = $('previewToggle'), note = $('previewNote'), msg = $('previewMsg');
    if (tog) tog.textContent = PREVIEW ? 'Show launch view' : 'Show preview view';
    if (msg) msg.textContent = PREVIEW ? 'Preview view. Dashed cards are slots waiting for client numbers, quotes or approvals.' : 'Launch view. This is what visitors will see.';
    if (note) note.hidden = !PREVIEW;
  }
  if ($('previewToggle')) $('previewToggle').addEventListener('click', () => { PREVIEW = !PREVIEW; renderPreview(); });
  renderPreview();

  /* ---------- Header and drawer ---------- */
  const header = document.querySelector('.site-header');
  const burger = document.querySelector('.burger'), drawer = $('drawer');
  function setDrawer(open) {
    if (!burger || !drawer) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    drawer.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (burger) burger.addEventListener('click', () => setDrawer(burger.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer && drawer.classList.contains('open')) { setDrawer(false); burger.focus(); } });
  matchMedia('(min-width:1101px)').addEventListener('change', m => { if (m.matches) setDrawer(false); });

  /* ---------- Count-up numbers ---------- */
  const fmt = n => n.toLocaleString('en-CA');
  document.querySelectorAll('.count').forEach(el => {
    const to = +el.dataset.to, suf = el.dataset.suffix || '';
    el.setAttribute('aria-label', fmt(to) + suf);
    if (reduce.matches || !('IntersectionObserver' in window)) return;
    const ob = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      ob.disconnect();
      el.textContent = '0' + suf;
      const t0 = performance.now(), dur = 1100;
      const tick = now => {
        const k = Math.min(1, (now - t0) / dur), eased = 1 - Math.pow(1 - k, 3);
        el.textContent = fmt(Math.round(to * eased)) + suf;
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    ob.observe(el);
  });

  /* ---------- Client marquee ---------- */
  const mq = $('marquee'), mqBtn = $('marqueeToggle');
  const setMq = paused => { mq.classList.toggle('paused', paused); mqBtn.setAttribute('aria-pressed', String(paused)); mqBtn.textContent = paused ? 'Play' : 'Pause'; };
  if (mq && mqBtn) {
  mqBtn.addEventListener('click', () => setMq(!mq.classList.contains('paused')));
  if (reduce.matches) { mq.classList.add('static'); mqBtn.hidden = true; }
  }

  /* ---------- Hero flow ---------- */
  let flowTimer = null;
  const flowSteps = [...document.querySelectorAll('#flowSteps .step')];
  const stopFlow = () => clearTimeout(flowTimer);
  function runFlow() {
    stopFlow();
    if (reduce.matches) { flowSteps.forEach(s => s.classList.add('done')); return; }
    let i = 0;
    flowSteps.forEach(s => s.classList.remove('done'));
    const tick = () => {
      if (i < flowSteps.length) { flowSteps[i++].classList.add('done'); flowTimer = setTimeout(tick, 900); }
      else flowTimer = setTimeout(() => { flowSteps.forEach(s => s.classList.remove('done')); i = 0; flowTimer = setTimeout(tick, 700); }, 3200);
    };
    flowTimer = setTimeout(tick, 600);
  }

  /* ---------- Reveal ---------- */
  const io = (!reduce.matches && 'IntersectionObserver' in window)
    ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' })
    : null;
  function revealIn(page) {
    page.querySelectorAll('.reveal:not(.in)').forEach((el, i) => {
      if (!io) { el.classList.add('in'); return; }
      el.style.transitionDelay = (el.closest('.hero') ? i * 80 : 0) + 'ms';
      io.observe(el);
    });
  }

  /* ---------- Router ---------- */
  const pages = [...document.querySelectorAll('[data-page]')];
  const ids = pages.map(p => p.dataset.page);
  let current = null;
  /* Page from the address: /seo, or the older #/seo form (kept for the single-file review build and old links). */
  function pageSlug() {
    if (/^#\//.test(location.hash)) return location.hash.replace(/^#\/?/, '').split(/[?#]/)[0];
    return location.pathname.replace(/\.html$/, '').replace(/\/+$/, '').split('/').pop();
  }
  function route() {
    const slug = pageSlug() || 'home';
    const id = ids.includes(slug) ? slug : (ids.includes('home') ? 'home' : ids[0]);
    pages.forEach(p => p.classList.toggle('active', p.dataset.page === id));
    document.querySelectorAll('.nav a, .drawer a:not(.btn)').forEach(a => {
      const t = (a.getAttribute('href') || '').replace(/^#?\/?/, '').split(/[?#]/)[0] || 'home';
      if (t === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    const page = pages.find(p => p.dataset.page === id);
    document.title = page.dataset.title;
    window.scrollTo(0, 0);
    if (current !== null) $('main').focus({ preventScroll: true });
    current = id;
    setDrawer(false);
    revealIn(page);
    if (id === 'home') runFlow(); else stopFlow();
    syncFloat();
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopFlow(); else if (current === 'home') runFlow(); });

  /* ---------- Floating contact ---------- */
  const fl = $('float');
  let inField = false;
  const vis = { hero:true, quote:false };
  if ('IntersectionObserver' in window) {
    const fo = new IntersectionObserver(es => { es.forEach(e => { vis[e.target.id === 'quote' ? 'quote' : 'hero'] = e.isIntersecting; }); syncFloat(); }, { threshold: 0.05 });
    [document.querySelector('.hero.hx'), $('quote')].forEach(el => { if (el) fo.observe(el); });
  }
  function syncFloat() {
    if (!fl) return;
    const mobile = innerWidth < 768;
    const home = current === 'home';
    const hide = inField || (current === 'contact' || current === 'free-growth-audit') || (home && (vis.hero || vis.quote)) || (!home && mobile && scrollY < 520);
    fl.classList.toggle('hide', hide);
  }
  document.addEventListener('focusin', e => { inField = e.target.matches('input,select,textarea'); syncFloat(); });
  document.addEventListener('focusout', () => { inField = false; setTimeout(syncFloat, 0); });
  addEventListener('scroll', () => { header.classList.toggle('scrolled', scrollY > 10); syncFloat(); }, { passive: true });
  addEventListener('resize', syncFloat);

  /* ---------- Form ---------- */
  const form = $('auditForm');
  const PHONE_LEN = { '+1':[10,10], '+1US':[10,10], '+91':[10,10], '+44':[10,11], '+61':[9,9], '+971':[8,9] };
  const RULES = {
    name: v => v.trim().length < 2 ? 'Enter your full name.' : (/[<>{}]/.test(v) ? 'Remove the < > { } characters.' : ''),
    business: v => v.trim().length < 2 ? 'Enter your business name.' : (/[<>{}]/.test(v) ? 'Remove the < > { } characters.' : ''),
    email: v => /^[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}$/i.test(v.trim()) ? '' : 'Enter a valid email address, like name@company.ca.',
    teamSize: v => v ? '' : 'Choose your team size.',
    phone: v => {
      if (/[a-z]/i.test(v)) return 'Use digits only.';
      let d = v.replace(/\D/g, ''); const cc = form.countryCode.value;
      if ((cc === '+1' || cc === '+1US') && d.length === 11 && d[0] === '1') d = d.slice(1);
      const [a, b] = PHONE_LEN[cc] || [7, 15];
      return d.length >= a && d.length <= b ? '' : `Enter a ${a === b ? a : a + ' to ' + b}-digit phone number.`;
    }
  };
  if (form) {
  const req = [...form.querySelectorAll('[required]')];
  const validate = el => { const m = RULES[el.name] ? RULES[el.name](el.value) : ''; el.setAttribute('aria-invalid', m ? 'true' : 'false'); const e = $(el.getAttribute('aria-describedby')); if (e) e.textContent = m; return !m; };
  req.forEach(el => { el.addEventListener('blur', () => { if (el.value) validate(el); }); el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') validate(el); }); el.addEventListener('change', () => { if (el.tagName === 'SELECT' && el.getAttribute('aria-invalid') === 'true') validate(el); }); });
  form.countryCode.addEventListener('change', () => { if (form.phone.value) validate(form.phone); });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    if (btn.disabled) return;
    if (!req.map(validate).every(Boolean)) { form.querySelector('[aria-invalid=true]').focus(); return; }
    if (form.website.value) return;
    btn.disabled = true; btn.textContent = 'Sending...'; $('auditErr').textContent = '';
    const fd = new FormData(form);
    const data = Object.fromEntries(fd); data.areas = fd.getAll('areas');
    data.idempotencyKey = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : Date.now() + '' + Math.random();
    delete data.countryCode; data.phone = form.countryCode.value.replace('US', '') + ' ' + data.phone;
    const lines = ['Name: ' + data.name, 'Business: ' + data.business, 'Email: ' + data.email, 'Phone: ' + data.phone, 'Team size: ' + data.teamSize,
      'Time lost on: ' + (data.areas.join(', ') || 'not given'), 'Notes: ' + (data.message || '')];
    const res = await sendLead('contact-audit', data, lines);
    if (res === 'error') {
      btn.disabled = false; btn.textContent = 'Request My Free Growth Audit';
      $('auditErr').textContent = 'We could not send your request. Please try again, or call (438) 855-4446.';
      return;
    }
    form.hidden = true;
    const ok = form.parentElement.querySelector('.ok'); $('auditOkText').textContent = LEAD_COPY.audit[res]; ok.classList.add('show'); ok.focus();
  });
  }

  addEventListener('hashchange', route);
  $('yr').textContent = new Date().getFullYear();
  route();
})();
;
(()=>{const flows={sales:[['Capture','Ad or website enquiry'],['Respond','SMS and email'],['Qualify','CRM and AI assistant'],['Book','Calendar link'],['Remind','Appointment reminders']],ai:[['Receive','Incoming question'],['Understand','Identify intent'],['Answer','Approved knowledge'],['Qualify','Collect relevant details'],['Escalate','Human handoff']],ops:[['Trigger','New task or record'],['Validate','Check required details'],['Process','Apply business rules'],['Sync','Update connected tools'],['Monitor','Log and flag exceptions']]};const track=document.getElementById('workflowTrack');if(!track)return;function render(k){track.replaceChildren(...flows[k].map((v,i)=>{let d=document.createElement('li');d.className='workflow-node';d.innerHTML='<span>0'+(i+1)+'</span><b>'+v[0]+'</b><small>'+v[1]+'</small>';return d}));document.querySelectorAll('[data-flow]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.flow===k)))}document.querySelectorAll('[data-flow]').forEach(b=>b.addEventListener('click',()=>render(b.dataset.flow)));render('sales');const a=document.getElementById('leadRange'),b=document.getElementById('minuteRange');function update(){document.getElementById('leadVal').value=a.value;document.getElementById('minuteVal').value=b.value;const h=a.value*b.value/60;document.getElementById('hoursVal').textContent=h.toFixed(1);document.getElementById('daysVal').textContent=(h/8).toFixed(1)}a.addEventListener('input',update);b.addEventListener('input',update);update();const demo=document.getElementById('heroDemo'),status=document.getElementById('demoStatus'),pause=document.getElementById('demoPause'),progress=demo.querySelector('.wf-progress i'),w=[...demo.querySelectorAll('.wire')],n=[...demo.querySelectorAll('.node')],sources=[...demo.querySelectorAll('.source-grid span')];const reduced=matchMedia('(prefers-reduced-motion: reduce)');let timer=null,index=0,paused=false,visible=false,cycle=0;const stages=[()=>[[sources[cycle%4]],'Demo: new enquiry received'],()=>[[w[0]],'Routing enquiry to CRM'],()=>[[n[0]],'Lead captured in CRM'],()=>[[w[1]],'Triggering instant follow-up'],()=>[[n[1],n[2]],'SMS and email sent'],()=>[[w[2]],'Starting qualification'],()=>[[n[3]],'AI qualifies lead and shares booking link'],()=>[[w[3]],'Booking confirmed'],()=>[[n[4]],'Appointment booked · reminders scheduled']];function clear(){clearTimeout(timer);timer=null}function reset(){clear();demo.querySelectorAll('.active,.complete').forEach(e=>e.classList.remove('active','complete'));index=0;progress.style.width='0%'}function tick(){clear();if(paused||!visible||document.hidden)return;demo.querySelectorAll('.active').forEach(e=>{e.classList.remove('active');e.classList.add('complete')});if(index===stages.length){status.textContent='Demo complete · ready for the next lead';timer=setTimeout(()=>{cycle++;reset();tick()},3200);return}const [els,msg]=stages[index]();els.forEach(e=>e.classList.add('active'));status.textContent=msg;progress.style.width=((++index)/stages.length*100)+'%';timer=setTimeout(tick,index%2===0?550:1050)}function setPaused(v){paused=v;demo.classList.toggle('paused',v);pause.setAttribute('aria-pressed',String(v));pause.textContent=v?'Play':'Pause';clear();if(!v)tick()}pause.addEventListener('click',()=>setPaused(!paused));if(reduced.matches){paused=true;pause.setAttribute('aria-pressed','true');pause.textContent='Play';n.forEach(e=>e.classList.add('complete'));progress.style.width='100%';}new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible&&!paused&&timer===null)tick();else if(!visible)clear()},{threshold:.25}).observe(demo);document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();else if(visible&&!paused)tick()});})();