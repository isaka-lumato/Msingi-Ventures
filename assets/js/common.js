/* Msingi Ventures: behaviour shared by every page (nav, language, goal memory, menus, reveals, contact form) */
window.MS = (() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = matchMedia('(max-width: 980px)');
const clamp01 = n => Math.max(0, Math.min(1, n));
const root = document.documentElement.dataset.root || './';
const store = {
  get: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
};

/* what a visitor can tell us they want; the home page asks, every page remembers */
const GOALS = [
  { en: 'register and set up a company', sw: 'kusajili na kuanzisha kampuni',
    you: 'register and set up a company', youSw: 'kusajili na kuanzisha kampuni',
    say: "Good. Let's get the legal and operational basics right from day one.",
    saySw: 'Vizuri. Tuweke misingi ya kisheria na mifumo ya kazi sawa tangu siku ya kwanza.',
    unit: 'Msingi Business Infrastructure', st: 1, topic: 'infrastructure',
    pts: ['Company registration, licences and permits', 'Post-registration tax and legal compliance', 'Clear structure and management routines from the start'],
    ptsSw: ['Usajili wa kampuni, leseni na vibali muhimu', 'Taratibu za kodi na sheria baada ya usajili', 'Muundo mzuri na taratibu za kazi tangu mwanzo'],
    cta: 'Explore Business Support', ctaSw: 'Angalia Huduma za Biashara', href: 'business-infrastructure/',
    stone: 'Your new company', stoneSw: 'Kampuni yako mpya' },
  { en: 'put systems into my operations', sw: 'kuweka mifumo kwenye kazi za kila siku',
    you: 'put systems into your operations', youSw: 'kuweka mifumo kwenye kazi zako za kila siku',
    say: "Let's move the business out of your head and into routines your team can run.",
    saySw: 'Tutoe biashara kichwani mwako, tuiweke kwenye mifumo ambayo timu yako inaweza kufuata.',
    unit: 'Msingi Business Infrastructure', st: 2, topic: 'infrastructure',
    pts: ['Clean record-keeping and cash controls', 'Clear staff roles, tools and daily procedures', 'Simple weekly numbers so you actually see performance'],
    ptsSw: ['Hesabu safi na udhibiti wa mapato na matumizi', 'Majukumu ya wafanyakazi, teknolojia na taratibu za kazi', 'Ripoti rahisi za kila wiki zinazoonyesha hali halisi'],
    cta: 'Explore Business Support', ctaSw: 'Angalia Huduma za Biashara', href: 'business-infrastructure/',
    stone: 'Your operations', stoneSw: 'Mifumo yako' },
  { en: 'grow sales and prepare for funding', sw: 'kuongeza mauzo na kujiandaa kwa mtaji',
    you: 'grow your sales and prepare for funding', youSw: 'kuongeza mauzo na kujiandaa kwa mtaji',
    say: 'More customers and healthier margins — backed by books banks and investors respect.',
    saySw: 'Wateja zaidi na faida inayoeleweka — pamoja na hesabu safi zinazokubalika benki na kwa wawekezaji.',
    unit: 'Msingi Business Infrastructure', st: 3, topic: 'infrastructure',
    pts: ['Sharper customer acquisition and sales processes', 'Expanding capacity without losing control', 'Bank-ready and investor-ready financial records'],
    ptsSw: ['Mbinu za kupata wateja na kuongeza mauzo', 'Kupanua uwezo wa biashara bila kupoteza mwelekeo', 'Kuandaa hesabu na nyaraka za mikopo au uwekezaji'],
    cta: 'Explore Business Support', ctaSw: 'Angalia Huduma za Biashara', href: 'business-infrastructure/',
    stone: 'Your growth', stoneSw: 'Ukuaji wako' },
  { en: 'find buyers or suppliers abroad', sw: 'kupata wanunuzi au wauzaji nje ya nchi',
    you: 'find buyers or suppliers abroad', youSw: 'kupata wanunuzi au wauzaji nje ya nchi',
    say: 'We find real factories, suppliers and buyers across East Africa and global markets.',
    saySw: 'Tunakutafutia viwanda, wauzaji na wanunuzi wa kweli Afrika Mashariki na nje ya nchi.',
    unit: 'TradeSafe Intelligence Unit', st: 3, topic: 'tradesafe',
    pts: ['Targeted buyer, factory and distributor searches', 'Market research before you import or export', 'Procurement, quality checks and sea, air or land cargo support'],
    ptsSw: ['Kutafuta wanunuzi, viwanda na wasambazaji wa kweli', 'Utafiti wa soko kabla hujaagiza au kuuza nje', 'Msaada wa manunuzi, ukaguzi wa mizigo na usafirishaji'],
    cta: 'Explore TradeSafe', ctaSw: 'Angalia TradeSafe', href: 'tradesafe/',
    stone: 'Your new market', stoneSw: 'Soko lako jipya' },
  { en: 'check a supplier before I pay', sw: 'kumchunguza muuzaji kabla sijalipa',
    you: 'check a supplier before you pay', youSw: 'kumchunguza muuzaji kabla hujalipa',
    say: "Smart call. Let's check the company, papers and red flags before a shilling moves.",
    saySw: 'Uamuzi wa busara. Tuchunguze kampuni, nyaraka na hatari kabla hata shilingi moja haijatoka.',
    unit: 'TradeSafe Intelligence Unit', st: 3, topic: 'tradesafe',
    pts: ['Company registry and counterparty verification', 'Line-by-line review of invoices, terms and shipping papers', 'Plain-spoken report: what is proven and what still needs checking'],
    ptsSw: ['Ukaguzi wa usajili wa kampuni na watu walio nyuma yake', 'Kukagua ankara, mikataba na nyaraka za mzigo kwa umakini', 'Ripoti ya wazi: kilichothibitika na ambacho bado kina maswali'],
    cta: 'Explore TradeSafe', ctaSw: 'Angalia TradeSafe', href: 'tradesafe/',
    stone: 'Your safe trade', stoneSw: 'Biashara salama' },
  { en: 'find an investor or partner', sw: 'kupata mwekezaji au mshirika',
    you: 'find an investor or partner', youSw: 'kupata mwekezaji au mshirika',
    say: "Let's tighten your numbers first, then bring the right partner to the table.",
    saySw: 'Tupange hesabu na taarifa zako vizuri kwanza, kisha tukutafutie mshirika sahihi.',
    unit: 'Msingi Business Exchange', st: 3, topic: 'exchange',
    pts: ['Getting your records and story ready for serious capital', 'Targeted investor and strategic partner searches', 'Clear partnership terms built to last'],
    ptsSw: ['Kuandaa hesabu na taarifa kwa ajili ya wawekezaji', 'Kutafuta wawekezaji na washirika wanaoendana nawe', 'Kuandaa makubaliano ya ushirikiano yenye uwazi'],
    cta: 'Explore Business Exchange', ctaSw: 'Angalia Business Exchange', href: 'business-exchange/',
    stone: 'Your next partner', stoneSw: 'Mshirika wako mpya' },
  { en: 'sell my business privately', sw: 'kuuza biashara yangu kwa usiri',
    you: 'sell your business privately', youSw: 'kuuza biashara yako kwa usiri',
    say: 'Years of hard work deserve a quiet, well-prepared sale on your terms.',
    saySw: 'Miaka ya juhudi zako inastahili mauzo ya umakini na ya siri.',
    unit: 'Msingi Business Exchange', st: 4, topic: 'exchange',
    pts: ['Private first review — your business is never publicly listed', 'Preparing your business so buyers see its real value', 'Structured, smooth handover to the new owner'],
    ptsSw: ['Mazungumzo ya siri kwanza — biashara yako haitangazwi hadharani', 'Kuandaa taarifa ili mnunuzi aone thamani halisi ya biashara', 'Makabidhiano ya utulivu kwa mmiliki mpya'],
    cta: 'Read the seller guide', ctaSw: 'Soma mwongozo wa muuzaji', href: 'business-exchange/sell/',
    stone: 'Your next chapter', stoneSw: 'Hatua yako mpya' },
  { en: 'buy an existing business', sw: 'kununua biashara iliyopo',
    you: 'buy an existing business', youSw: 'kununua biashara iliyopo',
    say: "Let's define what fits your goals — and look closely under the hood before you sign.",
    saySw: 'Tuweke vigezo vyako sawa — na tuikague biashara kwa kina kabla hujasaini.',
    unit: 'Msingi Business Exchange', st: 4, topic: 'exchange',
    pts: ['Clarifying your sector, location, budget and timeline', 'Evaluating records, liabilities and real operations before you commit', 'Clean transition once the deal closes'],
    ptsSw: ['Kupanga sekta, eneo, bajeti na muda unaopendelea', 'Kuchunguza hesabu, madeni na hali halisi kabla hujalipa', 'Makabidhiano safi baada ya makubaliano'],
    cta: 'Read the buyer guide', ctaSw: 'Soma mwongozo wa mnunuzi', href: 'business-exchange/buy/',
    stone: 'Your next business', stoneSw: 'Biashara yako mpya' },
  { en: 'hand my business to the next owner', sw: 'kukabidhi biashara kwa wamiliki wapya',
    you: 'hand your business to the next owner', youSw: 'kukabidhi biashara yako kwa wamiliki wapya',
    say: "You built something that matters. Let's make sure it keeps standing when you step back.",
    saySw: 'Umejenga kitu chenye thamani. Tuhakikishe kinaendelea kufanya kazi hata ukipumzika.',
    unit: 'Msingi Business Exchange', st: 4, topic: 'exchange',
    pts: ['Practical succession and handover planning', 'Transitioning leadership and ownership smoothly', 'Keeping value inside the company, not tied to one person'],
    ptsSw: ['Mpango mzuri wa kukabidhi biashara kwa warithi au wamiliki wapya', 'Kukabidhi uongozi na umiliki bila kuyumbisha kazi', 'Kufanya thamani ya kampuni ibaki imara hata bila wewe'],
    cta: 'Explore Business Exchange', ctaSw: 'Angalia Business Exchange', href: 'business-exchange/',
    stone: 'Your legacy', stoneSw: 'Urithi wako' }
];

let lang = 'en', cur = 0, chosen = false;
const savedGoal = parseInt(store.get('msingi-goal'), 10);
if (GOALS[savedGoal]) { cur = savedGoal; chosen = true; }
const langFns = [], goalFns = [], scrollFns = [];
const WA = 'https://wa.me/255726719106?text=';
const waText = g => lang === 'sw'
  ? (g ? `Habari Msingi Ventures, ningependa ${g.sw}.` : 'Habari Msingi Ventures, ningependa kuzungumza kuhusu biashara yangu.')
  : (g ? `Hello Msingi Ventures, I would like to ${g.en}.` : 'Hello Msingi Ventures, I would like to talk about my business.');
const goal = () => chosen ? GOALS[cur] : null;
function syncWa() { $$('[data-wa]').forEach(a => { a.href = WA + encodeURIComponent(waText(goal())); }); }
function setGoal(i) {
  cur = i;
  chosen = true;
  store.set('msingi-goal', String(i));
  syncWa();
  goalFns.forEach(fn => fn());
}

/* language: supports [data-sw] plain text, [data-sw-html] inline-link paragraphs, and [data-sw-placeholder] */
const swEls = $$('[data-sw]');
swEls.forEach(el => { el.dataset.en = el.textContent.trim(); });
const swHtmlEls = $$('[data-sw-html]');
swHtmlEls.forEach(el => { el.dataset.enHtml = el.innerHTML.trim(); });
const swPhEls = $$('[data-sw-placeholder]');
swPhEls.forEach(el => { el.dataset.enPlaceholder = el.getAttribute('placeholder') || ''; });

function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  swEls.forEach(el => { el.textContent = el.dataset[l]; });
  swHtmlEls.forEach(el => { el.innerHTML = l === 'sw' ? el.dataset.swHtml : el.dataset.enHtml; });
  swPhEls.forEach(el => { el.setAttribute('placeholder', l === 'sw' ? el.dataset.swPlaceholder : el.dataset.enPlaceholder); });
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  store.set('msingi-lang', l);
  syncWa();
  langFns.forEach(fn => fn(l));
  requestAnimationFrame(tick);
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

/* nav: clear over the dawn sky at the top of a page, solid white everywhere else */
const nav = $('#nav'), phero = $('.phero');
const api = { skyEnd: 0 };
function navTick() { nav.dataset.tone = scrollY + nav.offsetHeight < api.skyEnd ? 'clear' : 'solid'; }
if (phero) {
  const measure = () => { api.skyEnd = phero.offsetHeight * .9; navTick(); };
  new ResizeObserver(measure).observe(phero);
}

/* talk button: out of the way at the top of a page */
const talk = $('#talk'), talkBtn = $('#talkBtn');
function talkTick() {
  const gate = $('#day') || phero || $('.hero');
  const end = gate ? gate.offsetTop + gate.offsetHeight - innerHeight * .6 : 0;
  talk.classList.toggle('away', scrollY < end);
}

/* a partner check that ticks off as it scrolls past (home and TradeSafe) */
const route = $('#route'), stops = route ? $$('.stop', route) : [];
function routeTick() {
  if (!route) return;
  const r = route.getBoundingClientRect(), vh = innerHeight;
  const p = clamp01((vh * .82 - r.top) / (r.height + vh * .25));
  stops.forEach((s, i) => {
    const a = +s.dataset.at, b = i < stops.length - 1 ? +stops[i + 1].dataset.at : 1;
    s.classList.toggle('ok', p >= a);
    s.style.setProperty('--f', clamp01((p - a) / (b - a)).toFixed(3));
  });
  route.classList.toggle('done', p >= .95);
}
if (route && reduce) {
  stops.forEach(s => { s.classList.add('ok'); s.style.setProperty('--f', 1); });
  route.classList.add('done');
}

let ticking = false;
function tick() {
  navTick();
  talkTick();
  if (!reduce) routeTick();
  scrollFns.forEach(fn => fn());
}
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { ticking = false; tick(); });
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);

/* cards and headings settle into place as they arrive */
if (!reduce) {
  const rvEls = $$('.router-grid > div:first-child, .units .head, .unit, .expert, .bost .centre, .trade .centre, .check, .tnote, .trade .ctas, .four > div, .ins-head, .post, .steps > li, .contacts > *, .card, .split, .num > li, .facts > *, .stats > *, .callout, .sec .head, .sec .centre, .form, .aside');
  rvEls.forEach(el => el.classList.add('rv'));
  const rvIO = new IntersectionObserver(es => {
    es.filter(e => e.isIntersecting).forEach((e, k) => {
      const el = e.target;
      el.style.transitionDelay = `${(k * .08).toFixed(2)}s`;
      el.classList.add('seen');
      rvIO.unobserve(el);
      setTimeout(() => { el.style.transitionDelay = ''; }, 1600);
    });
  }, { threshold: .12, rootMargin: '0px 0px -5% 0px' });
  rvEls.forEach(el => rvIO.observe(el));
}

/* menu and talk button */
const menu = $('#menu'), menuBtn = $('#menuBtn');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) menu.querySelector('.big').focus();
}
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
$('#menuClose').addEventListener('click', () => { setMenu(false); menuBtn.focus(); });
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
const talkIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) talk.dataset.tone = e.target.dataset.bg; }), { rootMargin: '-90% 0px 0px 0px' });
$$('[data-bg]').forEach(s => talkIO.observe(s));
talkBtn.addEventListener('click', () => {
  const open = !talk.classList.contains('open');
  talk.classList.toggle('open', open);
  talkBtn.setAttribute('aria-expanded', String(open));
});
addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (menu.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  talk.classList.remove('open');
  talkBtn.setAttribute('aria-expanded', 'false');
});

/* local time in Dar es Salaam */
try {
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Dar_es_Salaam', hour: '2-digit', minute: '2-digit' });
  const clockTick = () => { $$('.clock').forEach(c => { c.textContent = fmt.format(new Date()); }); };
  clockTick();
  setInterval(clockTick, 20000);
} catch (err) { /* keep the placeholder */ }

/* contact form: nothing is stored or sent by this site; it composes a WhatsApp message or an email for the visitor to send */
const inq = $('#inq');
if (inq) {
  const topic = $('#topic'), hint = $('#topicHint'), err = $('#inqErr');
  const HINTS = {
    en: {
      _default: 'Pick an area above and we will tell you what details help us give a faster answer.',
      infrastructure: 'Tell us where your business stands today (idea, newly registered, or already running) and the main problem you want solved.',
      exchange: 'Let us know whether you want to sell, buy, bring in a partner, or plan a handover, plus your rough timeline. Keep private records for later.',
      tradesafe: 'Tell us the goods, the countries involved, and the supplier, buyer or quote you want us to check.',
      expert_support: 'Briefly explain the work needed (legal, tax, IT, HR, marketing, logistics or valuation) and any deadline.',
      expert_join: 'Share your field, qualifications, and whether you hold a licence for regulated work.',
      partnership: 'Briefly introduce your organisation and the collaboration you have in mind.',
      follow_up: 'Include the name you used and roughly when you first reached out so we can pull up your request.',
      general: "Ask anything in plain words. We'll connect you with the right team."
    },
    sw: {
      _default: 'Chagua eneo hapo juu ili uone maelezo machache yatakayotusaidia kukujibu haraka.',
      infrastructure: 'Tueleze biashara yako iko hatua gani (wazo, imesajiliwa au tayari inafanya kazi) na changamoto kuu unayotaka kutatua.',
      exchange: 'Tuambie kama unataka kuuza, kununua, kupata mshirika au kukabidhi biashara, na muda unaolenga. Nyaraka za siri ziweke kwa hatua ya baadaye.',
      tradesafe: 'Taja bidhaa, nchi husika, na kampuni au ofa unayotaka tuikague.',
      expert_support: 'Eleza kwa ufupi kazi unayohitaji (sheria, kodi, TEHAMA, wafanyakazi, masoko, usafirishaji au tathmini) na muda wako.',
      expert_join: 'Tueleze taaluma yako, uzoefu wako na kama una leseni ya huduma zinazosimamiwa kisheria.',
      partnership: 'Tutambulisha taasisi au kampuni yako kwa ufupi na ushirikiano unaoufikiria.',
      follow_up: 'Taja jina ulilotumia na tarehe ya karibu uliyotutafuta ili tupate taarifa zako haraka.',
      general: 'Uliza chochote kwa lugha ya kawaida. Tutakuunganisha na timu sahihi.'
    }
  };
  const showHint = () => {
    const map = HINTS[lang] || HINTS.en;
    hint.textContent = map[topic.value] || map._default;
  };
  const asked = new URLSearchParams(location.search).get('topic');
  if (asked && HINTS.en[asked]) topic.value = asked;
  else if (goal()) topic.value = goal().topic;
  const msg = $('#message');
  const draftFor = l => goal() ? (l === 'sw' ? `Ningependa ${goal().sw}. ` : `I would like to ${goal().en}. `) : '';
  let autoDraft = '';
  if (goal() && !msg.value) {
    autoDraft = draftFor(lang);
    msg.value = autoDraft;
  }
  showHint();
  topic.addEventListener('change', showHint);
  langFns.push(() => {
    showHint();
    if (autoDraft && msg.value === autoDraft) {
      autoDraft = draftFor(lang);
      msg.value = autoDraft;
    }
    if (err.textContent) err.textContent = lang === 'sw' ? 'Tafadhali chagua eneo, andika jina lako na ujumbe mfupi.' : 'Please choose a topic, add your name, and write a short message.';
  });
  inq.addEventListener('submit', e => {
    e.preventDefault();
    const via = e.submitter ? e.submitter.value : 'wa';
    const f = new FormData(inq);
    const need = ['topic', 'name', 'message'].filter(k => !String(f.get(k) || '').trim());
    if (need.length) {
      err.textContent = lang === 'sw'
        ? 'Tafadhali chagua eneo, andika jina lako na ujumbe mfupi.'
        : 'Please choose a topic, add your name, and write a short message.';
      inq.querySelector(`[name="${need[0]}"]`).focus();
      return;
    }
    err.textContent = '';
    const label = topic.options[topic.selectedIndex].text;
    const isSw = lang === 'sw';
    const lines = [
      `${isSw ? 'Eneo' : 'Topic'}: ${label}`,
      `${isSw ? 'Jina' : 'Name'}: ${f.get('name')}`
    ];
    if (String(f.get('company')).trim()) lines.push(`${isSw ? 'Kampuni' : 'Company'}: ${f.get('company')}`);
    if (String(f.get('reach')).trim()) lines.push(`${isSw ? 'Mawasiliano' : 'Contact'}: ${f.get('reach')}`);
    lines.push('', String(f.get('message')).trim());
    const text = lines.join('\n');
    if (via === 'mail') {
      const to = topic.value === 'tradesafe' ? 'tradesafe@msingiventure.co.tz' : 'info@msingiventure.co.tz';
      location.href = `mailto:${to}?subject=${encodeURIComponent(`${isSw ? 'Swali' : 'Inquiry'}: ${label}`)}&body=${encodeURIComponent(text)}`;
    } else {
      const greet = isSw ? 'Habari Msingi Ventures,' : 'Hello Msingi Ventures,';
      location.href = WA + encodeURIComponent(`${greet}\n\n${text}`);
    }
    $('#inqDone').hidden = false;
  });
}

syncWa();
document.addEventListener('DOMContentLoaded', () => {
  if (store.get('msingi-lang') === 'sw') setLang('sw');
  tick();
});

return {
  $, $$, reduce, narrow, clamp01, root, store, GOALS, WA, api,
  get lang() { return lang; },
  get cur() { return cur; },
  goal, waText, setGoal, setLang, tick,
  onLang: fn => langFns.push(fn),
  onGoal: fn => goalFns.push(fn),
  onScroll: fn => scrollFns.push(fn)
};
})();
