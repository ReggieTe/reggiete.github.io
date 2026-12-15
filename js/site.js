/* Regis Tembachako - reggiete.github.io
   Platform diagram, certifications, skills filter, scroll spy and reveals. */

/* -- EasyApply shared core services -- */
const CORE = [
  {id:'wallet',  n:'Wallet & ledger',  s:'Multi-currency, split settlement'},
  {id:'pay',     n:'Payments',         s:'Stripe, Paystack, PayPal, PayFast'},
  {id:'kyc',     n:'Identity & KYC',   s:'Self-hosted KYC/AML, e-signatures, 2FA'},
  {id:'live',    n:'Real-time',        s:'Mercure SSE, web push, FCM'},
  {id:'geo',     n:'Maps & geo',       s:'Google Places, GeoIP2 targeting'},
  {id:'media',   n:'Media & docs',     s:'S3, image pipeline, PDF exports'},
  {id:'admin',   n:'Master admin',     s:'One back office, every vertical'},
  {id:'apps',    n:'Flutter apps',     s:'Android, iOS, Huawei'},
];

/* -- the fourteen verticals -- */
const PLAY='https://play.google.com/store/apps/details?id=easyapplymove.app.za';
const VERTICALS = [
  {n:'Easy Move',      d:'Relocation and removals',            u:['pay','wallet','geo','live','apps','admin'], w:'move',      a:'.move'},
  {n:'Easy Clean',     d:'Home and office cleaning',           u:['pay','wallet','geo','live','apps','admin'], w:'clean',     a:'.clean'},
  {n:'Easy Rent',      d:'Vehicle and asset rental',           u:['pay','wallet','kyc','geo','media','apps','admin'], w:'rent', a:'.rental'},
  {n:'Easy Handy',     d:'Handyman jobs and bids',             u:['pay','wallet','live','geo','apps','admin'], w:'handy',     a:'.handy'},
  {n:'Easy Menu',      d:'Restaurant menus, ordering and QR',  u:['pay','wallet','live','media','apps','admin'], w:'cmenu',   a:'.menu'},
  {n:'Easy Book',      d:'Appointment booking',                u:['pay','wallet','live','apps','admin'],       w:'book',      a:'.book'},
  {n:'Easy Job',       d:'Recruitment and vacancies',          u:['kyc','media','live','apps','admin'],        w:'vacancy',   a:'.vacancy'},
  {n:'Easy Loan',      d:'Loan applications',                  u:['kyc','pay','media','apps','admin'],         w:'loan',      a:''},
  {n:'Easy Cover',     d:'Insurance cover',                    u:['kyc','pay','wallet','media','apps','admin'], w:'insurance', a:'.cover'},
  {n:'Easy Debt Free', d:'Debt counselling',                   u:['kyc','media','live','apps','admin'],        w:'debt',      a:''},
  {n:'Easy Ad',        d:'Classifieds and ad board',           u:['pay','media','geo','apps','admin'],         w:'ad',        a:'.ad'},
  {n:'Easy Deal',      d:'Deals and promotions',               u:['pay','wallet','geo','apps','admin'],        w:'deal',      a:''},
  {n:'Easy Inspect',   d:'Vehicle and property inspections',   u:['media','geo','kyc','apps','admin'],         w:'inspect',   a:'.inspect'},
  {n:'Easy Profile',   d:'Shared identity and wallet',         u:['wallet','kyc','pay','admin','apps'],        w:'profile',   a:''},
];

/* -- certifications, with verification links -- */
const CERTS = [
  {n:'Adobe Certified Expert — Adobe Commerce Developer', by:'Adobe', d:'Aug 2025', e:1,
   v:'https://certification.adobe.com/credential/verify/8748de0f-846b-11f0-8ca0-42010a400fd3'},
  {n:'Adobe Certified Expert — Adobe Commerce Business Practitioner', by:'Adobe', d:'Jul 2025', e:1,
   v:'https://certification.adobe.com/credential/verify/c0473940-699a-11f0-9b2a-42010a400fc3'},
  {n:'Adobe Certified Expert — Adobe Commerce Front-End Developer', by:'Adobe', d:'Jun 2025', e:1,
   v:'https://certification.adobe.com/credential/verify/f3b7eb91-4e19-11f0-9b2a-42010a400fc3'},
  {n:'Professional Developer — Adobe Commerce (AD0-E717)', by:'SwiftOtter', d:'Aug 2024',
   v:'https://www.credential.net/945e91da-c797-4912-9a11-6706f298be0b#acc.3rSEKjB7'},
  {n:'Adobe Certified Professional — Adobe Commerce Developer', by:'Adobe', d:'Jul 2024',
   v:'https://certification.adobe.com/credential/verify/8f96fe8b-1f1c-466e-ba86-c0c7718c1aeb'},
  {n:'Adobe Certified Professional — Adobe Commerce Business Practitioner', by:'Adobe', d:'May 2024',
   v:'https://certification.adobe.com/credential/verify/cdf41e55-b05b-4738-9a9e-7a19b30cc5ed'},
  {n:'Adobe Certified Professional — Adobe Commerce Front-End Developer', by:'Adobe', d:'Apr 2024',
   v:'https://certification.adobe.com/credential/verify/f76ace19-aa4c-4811-8db7-68191429a635'},
];

/* -- skills, grouped and tagged for filtering -- */
const STACK = [
  {h:'Adobe Commerce Cloud', t:['commerce','infra'], i:['Cloud Pro: Integration, Staging and Production','ECE-Tools, Fastly CDN and purge by tag','New Relic APM, go-live checklists']},
  {h:'DXP integration', t:['dxp'], i:['AEM as content owner: Content Fragments, GraphQL, cache invalidation','CDP, Target and AJO for behaviour','Salesforce / CRM for the customer','SAP / ERP for price, stock and finance','One writer, many readers']},
  {h:'Adobe Commerce / Magento 2', t:['commerce'], i:['Custom modules, EAV, plugins and observers, service contracts','Declarative schema, admin grids, indexers, cron and queues','Multi-store, Knockout.js, upgrade-safe customisation']},
  {h:'Commerce platforms', t:['commerce'], i:['Adobe Commerce / Magento 2 (primary)','WooCommerce, PrestaShop, Shopify']},
  {h:'Integrations', t:['dxp','backend'], i:['REST and GraphQL APIs, ERP / CRM connectors','Payment gateways, signed webhooks','Idempotency and reconciliation']},
  {h:'AWS custom deployments', t:['infra'], i:['EC2, ALB, VPC, RDS, S3, CloudFront, IAM, CloudWatch','CI/CD via GitHub Actions, rolling deploys, backups and rollback','Self-hosted commerce and integration middleware']},
  {h:'Languages & tools', t:['backend'], i:['PHP 8, SQL, JavaScript, Python, Dart','Symfony, Laravel, Flutter','MySQL / MariaDB, Redis, Varnish, Elasticsearch / OpenSearch','Docker, Linux, Nginx, Git, Postman, Blackfire, Cloudflare','Working knowledge: Node.js, TypeScript, React, Spring Boot, .NET']},
  {h:'Delivery & AI-first engineering', t:['ai'], i:['Code review as a quality gate, PHPUnit, SOLID, PSR, OWASP Top 10','Agile / Scrum, mentoring','Claude Code and Cursor','Multi-agent pipelines with an adversarial review gate','Anthropic and Gemini APIs']},
];
const FILTERS = [['all','Everything'],['commerce','Commerce'],['dxp','DXP & integration'],
  ['backend','Backend'],['infra','Cloud & infra'],['ai','AI-first delivery']];

/* --- build the platform diagram --- */
const vWrap = document.getElementById('verticals');
vWrap.innerHTML = VERTICALS.map((v,i)=>`
  <button class="vert" type="button" data-v="${i}" aria-pressed="${i===4}" style="transition-delay:${40+i*26}ms">
    <span class="vi">${String(i+1).padStart(2,'0')}</span>
    <span class="vn">${v.n}</span>
    <span class="vd">${v.d}</span>
  </button>`).join('');

const spine = document.getElementById('spine');
spine.innerHTML = CORE.map(c=>`
  <div class="core" data-c="${c.id}"><span class="cn">${c.n}</span><span class="cs">${c.s}</span></div>`).join('');

function selectVertical(i){
  const v = VERTICALS[i];
  document.querySelectorAll('.vert').forEach((b,j)=>b.setAttribute('aria-pressed', j===i));
  document.getElementById('pName').textContent = v.n;
  document.getElementById('pDesc').textContent = v.d + '.';
  document.getElementById('pChips').innerHTML = CORE.map(c=>
    `<span class="chip ${v.u.includes(c.id)?'lit':''}">${c.n}</span>`).join('');
  document.querySelectorAll('.core').forEach(el=>
    el.classList.toggle('lit', v.u.includes(el.dataset.c)));
  const site=`https://${v.w}.easyapply.co.za`;
  document.getElementById('pStores').innerHTML =
    `<a class="store" href="${site}" target="_blank" rel="noopener">${v.w}.easyapply.co.za ↗</a>`+
    `<a class="store" href="${PLAY+v.a}" target="_blank" rel="noopener">${v.a?'Google Play ↗':'In the Easy Mega app ↗'}</a>`;
}
vWrap.addEventListener('click', e=>{
  const b = e.target.closest('[data-v]'); if(b) selectVertical(+b.dataset.v);
});
vWrap.addEventListener('keydown', e=>{
  if(!['ArrowRight','ArrowLeft'].includes(e.key)) return;
  const btns=[...document.querySelectorAll('.vert')], i=btns.indexOf(document.activeElement);
  if(i<0) return; e.preventDefault();
  const n=(i+(e.key==='ArrowRight'?1:-1)+btns.length)%btns.length;
  btns[n].focus(); selectVertical(n);
});
selectVertical(4);

/* --- certifications --- */
document.getElementById('certs').innerHTML = CERTS.map(c=>`
  <article class="cert ${c.e?'exp':''}">
    <span class="lvl">${c.e?'Expert':'Professional'}</span>
    <div><div class="cname">${c.n}</div><div class="cmeta">${c.by}</div></div>
    <div class="cdate">${c.d}<a href="${c.v}" target="_blank" rel="noopener">Verify ↗</a></div>
  </article>`).join('');

/* --- skills + filter --- */
const skills = document.getElementById('skills');
skills.innerHTML = STACK.map(g=>`
  <section class="sgroup" data-tags="${g.t.join(' ')}">
    <h3>${g.h}</h3>
    <ul>${g.i.map(x=>`<li>${x}</li>`).join('')}</ul>
  </section>`).join('');

const bar = document.getElementById('skillbar');
FILTERS.forEach(([id,label],k)=>{
  const b=document.createElement('button');
  b.type='button'; b.className='filt'+(k===0?' on':''); b.dataset.f=id; b.textContent=label;
  bar.appendChild(b);
});
bar.addEventListener('click', e=>{
  const b=e.target.closest('[data-f]'); if(!b) return;
  bar.querySelectorAll('.filt').forEach(x=>x.classList.toggle('on', x===b));
  const f=b.dataset.f;
  skills.querySelectorAll('.sgroup').forEach(g=>
    g.classList.toggle('dim', f!=='all' && !g.dataset.tags.split(' ').includes(f)));
});

/* --- scroll spy (rail + top bar) --- */
const railLinks=[...document.querySelectorAll('#rail a')];
const topLinks=[...document.querySelectorAll('#topnav a')];
const ids=railLinks.map(a=>a.getAttribute('href').slice(1));
const spy=new IntersectionObserver(es=>{
  es.forEach(en=>{
    if(!en.isIntersecting) return;
    const h='#'+en.target.id;
    railLinks.forEach(a=>a.classList.toggle('on', a.getAttribute('href')===h));
    topLinks.forEach(a=>a.classList.toggle('on', a.getAttribute('href')===h));
  });
},{rootMargin:'-84px 0px -62% 0px'});
ids.forEach(i=>{const el=document.getElementById(i); if(el) spy.observe(el);});

/* --- reveals --- */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce || !('IntersectionObserver' in window)){
  document.querySelectorAll('.rise').forEach(e=>e.classList.add('in'));
  vWrap.classList.add('go');
}else{
  const rev=new IntersectionObserver(es=>es.forEach(en=>{
    if(en.isIntersecting){ en.target.classList.add('in'); rev.unobserve(en.target); }
  }),{rootMargin:'0px 0px -12% 0px'});
  document.querySelectorAll('.rise').forEach(e=>rev.observe(e));
  const gridRev=new IntersectionObserver(es=>es.forEach(en=>{
    if(en.isIntersecting){ vWrap.classList.add('go'); gridRev.disconnect(); }
  }),{rootMargin:'0px 0px -18% 0px'});
  gridRev.observe(vWrap);
}

/* --- print --- */
document.getElementById('printBtn').addEventListener('click', ()=>window.print());

/* --- theme: system by default, the visitor's choice once made --- */
(function(){
  const btn=document.getElementById('themeBtn'); if(!btn) return;
  const root=document.documentElement, mq=window.matchMedia('(prefers-color-scheme: dark)');
  const current=()=>root.dataset.theme || (mq.matches?'dark':'light');
  const label=()=>btn.setAttribute('aria-label', current()==='dark'?'Switch to light theme':'Switch to dark theme');
  btn.addEventListener('click',()=>{
    const next=current()==='dark'?'light':'dark';
    root.dataset.theme=next;
    try{localStorage.setItem('theme',next);}catch(e){}
    label();
  });
  mq.addEventListener && mq.addEventListener('change',label);
  label();
})();

/* --- read more: items with a header, a summary and a description
   (projects, jobs, AI systems) show the description on demand. Without
   JS, or when printing, everything stays open. --- */
document.querySelectorAll('.proj, .job, .sys').forEach((item,k)=>{
  const list=item.querySelector(':scope > ul'); if(!list) return;
  list.id=list.id||`more-${k}`;
  const btn=document.createElement('button');
  btn.type='button'; btn.className='more';
  btn.setAttribute('aria-controls',list.id);
  const set=open=>{
    item.classList.toggle('open',open);
    btn.setAttribute('aria-expanded',open);
    btn.innerHTML=`${open?'Read less':'Read more'}<span aria-hidden="true">${open?'−':'+'}</span>`;
  };
  btn.addEventListener('click',()=>set(!item.classList.contains('open')));
  list.after(btn); set(false);
});
