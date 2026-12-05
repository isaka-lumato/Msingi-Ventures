/* Msingi Ventures: home page (rising building, the Monday phone, the router, the four stages, the promises and the foundation stone) */
{
const { $, $$, reduce, narrow, clamp01, GOALS, WA } = MS;
let seed = 1;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const r0 = n => Math.round(n);
const STAGES = { en: ['', 'Build', 'Operate', 'Scale', 'Transfer'], sw: ['', 'Jenga', 'Endesha', 'Kuza', 'Kabidhi'] };
const lang = () => MS.lang;

/* hero: the four blocks of the building rise one after another on the foundation */
const G = 800, BW = 105, B = [[1040, 180], [1160, 280], [1280, 390], [1400, 510]];
const X0 = -1200, XW = 3200;
const delay = i => .5 + i * .22;
function heroScene() {
  seed = 20261205;
  let far = '', mid = '', midLit = '', blk = '', piles = '', lattice = '';
  for (let x = X0; x < X0 + XW;) {
    const w = 34 + rnd() * 56, cap = x < 900 ? 86 : 240, h = 30 + rnd() * (cap - 30);
    far += `<rect x="${r0(x)}" y="${r0(G - h)}" width="${r0(w)}" height="${r0(h) + 2}"/>`;
    if (x > 900 && rnd() > .78) far += `<rect x="${r0(x + w / 2)}" y="${r0(G - h - 22)}" width="2" height="22"/>`;
    x += w + 3 + rnd() * 8;
  }
  for (let x = X0; x < X0 + XW;) {
    const w = 56 + rnd() * 72, cap = x < 900 ? 60 : 170, h = 26 + rnd() * (cap - 26);
    mid += `<rect x="${r0(x)}" y="${r0(G - h)}" width="${r0(w)}" height="${r0(h) + 2}"/>`;
    for (let wy = G - h + 12; wy < G - 14; wy += 16) for (let wx = x + 8; wx < x + w - 12; wx += 13) if (rnd() > .87) midLit += `<rect x="${r0(wx)}" y="${r0(wy)}" width="5" height="7"/>`;
    x += w + 24 + rnd() * 80;
  }
  B.forEach(([bx, h], i) => {
    const y = G - h;
    let win = '';
    for (let wy = y + 24; wy <= G - 42; wy += 30) for (const c of [14, 40, 66]) {
      win += rnd() > .4
        ? `<rect class="lit" style="--w:${(rnd() * .9).toFixed(2)}s" x="${bx + c}" y="${wy}" width="16" height="18"/>`
        : `<rect class="dim" x="${bx + c}" y="${wy}" width="16" height="18"/>`;
    }
    blk += `<g class="blk" style="--d:${delay(i).toFixed(2)}s"><rect x="${bx}" y="${y}" width="${BW}" height="${h}" fill="#1a56a0"/><rect x="${bx + BW - 20}" y="${y}" width="20" height="${h}" fill="#134583"/><rect x="${bx}" y="${y}" width="5" height="${h}" fill="#4d8fd9"/><rect x="${bx - 4}" y="${y - 8}" width="${BW + 8}" height="8" fill="#2a6cbc"/>${win}</g>`;
    piles += `<rect x="${bx + 14}" y="826" width="12" height="56"/><rect x="${bx + BW - 26}" y="826" width="12" height="56"/>`;
  });
  for (let y = 166; y < G; y += 24) lattice += `M1540 ${y}L1564 ${y + 24}M1564 ${y}L1540 ${y + 24}M1540 ${y}H1564`;
  for (let x = 1180; x < 1600; x += 20) lattice += `M${x} 150L${x + 10} 166L${x + 20} 150`;
  return `<g fill="#7da3cf" opacity=".42">${far}</g>
<g fill="#0f2f57">${mid}</g>
<g fill="#ffc98a" opacity=".7">${midLit}</g>
${blk}
<g class="crane">
<g fill="none" stroke="#fa770b"><path d="M1540 150V800M1564 150V800M1180 150H1600M1180 166H1540M1564 166H1600" stroke-width="3"/><path d="${lattice}" stroke-width="1.6"/><path d="M1540 150L1552 98L1564 150M1552 98L1190 150M1552 98L1600 138" stroke-width="2"/></g>
<rect x="1510" y="166" width="30" height="28" fill="#fa770b"/><rect x="1514" y="171" width="22" height="11" fill="#0a2343"/>
<rect x="1572" y="166" width="28" height="24" fill="#c25600"/>
<rect x="1440" y="166" width="24" height="7" fill="#ffa650"/>
<g class="hook"><path d="M1452 173V182M1452 182L1402 190M1452 182L1502 190" fill="none" stroke="#e6f0fb" stroke-width="1.6"/><rect x="1396" y="190" width="112" height="12" fill="#fa770b"/><rect x="1396" y="190" width="112" height="3" fill="#ffa650"/></g>
</g>
<rect x="${X0}" y="826" width="${XW}" height="600" fill="#fff"/>
<rect class="slab" x="${X0}" y="800" width="${XW}" height="26" fill="#fa770b"/>
<rect class="slab" x="${X0}" y="800" width="${XW}" height="3" fill="#ffa650"/>
<g class="piles" fill="#fa770b">${piles}</g>`;
}

/* the building in the four-stage panel: four blocks like the bars of the logo, and a flag when it is done */
function tower() {
  seed = 77;
  const g = 360, bw = 96, xs = [40, 168, 296, 424], hs = [90, 155, 220, 285];
  let s = `<defs><pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2" height="10" fill="#fff" fill-opacity=".07"/></pattern></defs><rect x="0" y="${g + 16}" width="560" height="64" fill="url(#hatch)"/>`;
  xs.forEach((x, i) => {
    const h = hs[i], y = g - h;
    let win = '';
    for (let wy = y + 20; wy <= g - 32; wy += 26) for (const c of [14, 40, 66]) win += `<rect class="win${rnd() > .72 ? ' off' : ''}" x="${x + c}" y="${wy}" width="14" height="15"/>`;
    s += `<g class="b"><rect class="ghost" x="${x}" y="${y}" width="${bw}" height="${h}"/><g class="solid"><rect x="${x}" y="${y}" width="${bw}" height="${h}" fill="#1a56a0"/><rect x="${x + bw - 18}" y="${y}" width="18" height="${h}" fill="#134583"/><rect x="${x}" y="${y}" width="5" height="${h}" fill="#4d8fd9"/>${win}<rect class="cap" x="${x - 4}" y="${y - 8}" width="${bw + 8}" height="8"/></g><rect class="pile" x="${x + 12}" y="${g + 16}" width="10" height="48"/><rect class="pile" x="${x + bw - 22}" y="${g + 16}" width="10" height="48"/></g>`;
  });
  return s + `<rect class="slab" x="0" y="${g}" width="560" height="16"/><rect x="0" y="${g}" width="560" height="3" fill="#ffa650"/><g class="flag"><path d="M472 67V24" stroke="#dfe4ea" stroke-width="2.5"/><path d="M473.5 25H507L499.5 34.5L507 44H473.5Z" fill="#fa770b"/></g>`;
}

/* Dar es Salaam harbour at dusk */
function port() {
  seed = 314159;
  const PAL = ['#fa770b', '#1a56a0', '#dfe4ea', '#8d969e', '#b4461d', '#2f6aa8', '#ffa650', '#0f3d74'];
  const pick = () => PAL[Math.floor(rnd() * PAL.length)];
  let city = '', shim = '', boxes = '', yard = '', cranes = '';
  for (let x = -400; x < 880;) {
    const w = 12 + rnd() * 26, tall = x > -300 && x < 380, h = 5 + rnd() * (tall ? 46 : 16);
    if (x < 470 || x > 660) city += `<rect x="${r0(x)}" y="${r0(288 - h)}" width="${r0(w)}" height="${r0(h) + 14}"/>`;
    x += w + 2 + rnd() * 12;
  }
  for (let i = 0; i < 15; i++) {
    const w = 170 - i * 8 + rnd() * 40;
    shim += `<rect x="${r0(560 - w / 2 + (rnd() - .5) * 40)}" y="${304 + i * 7}" width="${r0(w)}" height="2" opacity="${(.75 - i * .045).toFixed(2)}"/>`;
  }
  for (let x = 744; x < 1232; x += 36) {
    const n = 1 + Math.floor(rnd() * 4.6);
    for (let k = 0; k < n; k++) boxes += `<rect x="${x}" y="${253 - k * 16}" width="34" height="15" fill="${pick()}"/>`;
  }
  [[1504, 3], [1540, 2], [1576, 3], [1612, 1], [1648, 2]].forEach(([x, n]) => { for (let k = 0; k < n; k++) yard += `<rect x="${x}" y="${274 - k * 16}" width="34" height="15" fill="${pick()}"/>`; });
  [900, 1120, 1430].forEach(x => {
    cranes += `<path d="M${x} 292V150M${x + 60} 292V150M${x - 6} 150H${x + 66}M${x} 205H${x + 60}M${x} 292L${x + 60} 205M${x + 60} 292L${x} 205" stroke-width="5"/><path d="M${x - 200} 130H${x + 110}" stroke-width="8"/><path d="M${x + 4} 130L${x + 30} 62L${x + 56} 130M${x + 30} 62L${x - 200} 127M${x + 30} 62L${x + 110} 128" stroke-width="3"/><rect x="${x + 64}" y="134" width="44" height="18" fill="#d65f0e" stroke="none"/><rect x="${x - 132}" y="134" width="24" height="10" fill="#ffa650" stroke="none"/><path d="M${x - 124} 144V196M${x - 116} 144V196" stroke="#f3d6b8" stroke-width="1.5"/><rect x="${x - 136}" y="196" width="32" height="6" fill="#ffa650" stroke="none"/>`;
  });
  return `<defs>
<linearGradient id="dusk" gradientUnits="userSpaceOnUse" x1="0" y1="20" x2="0" y2="300"><stop offset="0" stop-color="#f2a96e" stop-opacity="0"/><stop offset=".6" stop-color="#e99a62" stop-opacity=".5"/><stop offset="1" stop-color="#ffc996"/></linearGradient>
<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b5f86"/><stop offset="1" stop-color="#0b2140"/></linearGradient>
</defs>
<rect x="-400" y="-400" width="2400" height="700" fill="url(#dusk)"/>
<circle cx="560" cy="294" r="64" fill="#ffe2bd" opacity=".45"/><circle cx="560" cy="294" r="30" fill="#fff8ee"/>
<g fill="#4b5d7f">${city}</g>
<rect x="-400" y="300" width="2400" height="220" fill="url(#sea)"/>
<g fill="#ffd2a1">${shim}</g>
<rect x="860" y="290" width="1200" height="30" fill="#0c1a2c"/>
<rect x="860" y="290" width="1200" height="3" fill="#2a4361"/>
<g fill="none" stroke="#f2741a" stroke-linecap="square">${cranes}</g>
<g>${yard}</g>
<path d="M690 268H1345L1322 320H724Z" fill="#0a1524"/>
<path d="M715 306H1328L1323 318H723Z" fill="#7a2a17"/>
<g>${boxes}</g>
<rect x="1252" y="198" width="54" height="70" fill="#dfe4ea"/>
<rect x="1252" y="208" width="54" height="6" fill="#0a1524"/>
<rect x="1310" y="214" width="16" height="54" fill="#0a1524"/>
<rect x="700" y="320" width="640" height="16" fill="#0a1524" opacity=".35"/>`;
}

/* granite flecks on the foundation stone */
function specks() {
  seed = 4242;
  let s = '';
  for (let i = 0; i < 170; i++) s += `<circle cx="${(64 + rnd() * 392).toFixed(1)}" cy="${(40 + rnd() * 212).toFixed(1)}" r="${(.5 + rnd() * 1.3).toFixed(2)}" opacity="${(.05 + rnd() * .14).toFixed(2)}"/>`;
  return s;
}

const hero = $('.hero'), sceneBox = $('.scene'), scene = $('#scene'), tagsEl = $('#tags'), nav = $('#nav');
scene.innerHTML = heroScene();
$('#tower').innerHTML = tower();
$('#port').innerHTML = port();
$('#speck').innerHTML = specks();

/* stage pills that land on top of each block */
const CHECK = '<svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="11" fill="#191c1f"/><path d="M6.6 11.4l3 3 5.8-6.2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
tagsEl.innerHTML = B.map((_, i) => `<span class="tag" style="--d:${delay(i).toFixed(2)}s">${CHECK}<b>${STAGES.en[i + 1]}</b></span>`).join('');
const tagEls = $$('.tag', tagsEl);
function placeTags() {
  const m = scene.getScreenCTM();
  if (!m) return;
  const hr = hero.getBoundingClientRect();
  tagEls.forEach((t, i) => {
    const [bx, h] = B[i];
    const p = new DOMPoint(bx + BW / 2, G - h - 16).matrixTransform(m);
    t.style.left = `${(p.x - hr.left).toFixed(1)}px`;
    t.style.top = `${(p.y - hr.top).toFixed(1)}px`;
  });
}

/* frame the scene: wide screens keep the building right of the headline, phones crop to the building */
function frameScene() {
  if (narrow.matches) {
    const W = sceneBox.clientWidth, H = sceneBox.clientHeight;
    if (W && H) {
      const A = W / H, vh = A >= 640 / 780 ? 780 : 640 / A, vw = vh * A;
      scene.setAttribute('viewBox', `${(1640 - vw).toFixed(1)} ${(900 - vh).toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`);
    }
    scene.setAttribute('preserveAspectRatio', 'xMidYMax slice');
    MS.api.skyEnd = sceneBox.offsetTop + sceneBox.offsetHeight * .88;
  } else {
    scene.setAttribute('viewBox', '0 0 1600 900');
    scene.setAttribute('preserveAspectRatio', 'xMaxYMax slice');
    MS.api.skyEnd = hero.offsetHeight * .84;
  }
  const m = scene.getScreenCTM();
  if (m) {
    const hr = hero.getBoundingClientRect(), c = new DOMPoint(1250, 800).matrixTransform(m);
    hero.style.setProperty('--gx', `${(c.x - hr.left).toFixed(0)}px`);
    hero.style.setProperty('--gy', `${(c.y - hr.top).toFixed(0)}px`);
    hero.style.setProperty('--gr', `${(920 * m.a).toFixed(0)}px`);
  }
  placeTags();
  MS.tick();
}
new ResizeObserver(frameScene).observe(hero);

const h1 = $('.hero h1');
function splitH1() {
  const words = h1.textContent.trim().split(/\s+/);
  h1.textContent = '';
  words.forEach((w, i) => {
    const outer = document.createElement('span'), inner = document.createElement('span');
    outer.className = 'w';
    inner.textContent = w;
    inner.style.setProperty('--i', i);
    outer.append(inner);
    h1.append(outer);
    if (i < words.length - 1) h1.append(' ');
  });
}
splitH1();

/* one ordinary Monday: the owner's phone fills up as you scroll, one message at a time */
const day = $('#day'), dayTrack = $('.day-track'), phone = $('.phone'), notes = $$('.note');
const dayCount = $('#dayCount'), dayLabel = $('#dayLabel'), lockTime = $('#lockTime'), statusTime = $('#statusTime');
const DAY_AT = [.06, .17, .28, .39, .5, .61], DAY_END = .74;
const DAY_LABEL = {
  en: n => n === 1 ? 'decision today waiting on you alone' : 'decisions today waiting on you alone',
  sw: n => n === 1 ? 'uamuzi wa leo unaokusubiri wewe tu' : 'maamuzi ya leo yanayokusubiri wewe tu'
};
let dayShown = 0, dayTarget = 0, dayEnd = false, dayT = 0;
function dayPaint() {
  notes.forEach((el, i) => el.classList.toggle('in', i < dayShown));
  const t = dayShown ? notes[dayShown - 1].dataset.t : '06:00';
  lockTime.textContent = t;
  statusTime.textContent = t;
  if (dayCount.textContent !== String(dayShown)) {
    dayCount.textContent = dayShown;
    if (!reduce) { dayCount.classList.remove('bump'); void dayCount.offsetWidth; dayCount.classList.add('bump'); }
  }
  dayLabel.textContent = DAY_LABEL[lang()](dayShown);
  day.classList.toggle('end', dayEnd && dayShown === notes.length);
}
function dayStep() {
  if (dayShown === dayTarget) { dayT = 0; return; }
  dayShown += dayShown < dayTarget ? 1 : -1;
  dayPaint();
  dayT = setTimeout(dayStep, 320);
}
function dayTick() {
  const vh = innerHeight;
  let n, end;
  if (narrow.matches) {
    n = notes.filter(el => el.getBoundingClientRect().top < vh * .86).length;
    end = n === notes.length && notes[n - 1].getBoundingClientRect().bottom < vh * .92;
  } else {
    const r = dayTrack.getBoundingClientRect(), span = r.height - vh;
    const p = span > 0 ? clamp01(-r.top / span) : 1;
    n = DAY_AT.filter(a => p >= a).length;
    end = p >= DAY_END;
  }
  if (end !== dayEnd) { dayEnd = end; dayPaint(); }
  if (n !== dayTarget) { dayTarget = n; if (!dayT) dayStep(); }
}
function fitPhone() {
  if (narrow.matches || reduce) { phone.style.removeProperty('--s'); return; }
  const room = innerHeight - nav.offsetHeight - 32;
  phone.style.setProperty('--s', Math.min(1, room / phone.offsetHeight).toFixed(3));
}
if (reduce) { dayShown = dayTarget = notes.length; dayEnd = true; }
dayPaint();

/* router: say what you want, get a straight answer, and the site remembers it */
const FIRST = {
  en: "Start with a quick message, not a long form. We'll agree on the exact work before asking for sensitive records or fees.",
  sw: 'Anza kwa ujumbe mfupi tu, si fomu ndefu. Tutakubaliana kazi ya kufanya kabla ya kuomba nyaraka za ndani au malipo yoyote.'
};
const FIN = {
  en: g => g
    ? `You told us you want to ${g.you}. Send us a few plain lines — we'll map out the next step and agree on the scope before anything begins.`
    : "Send us a few plain lines about what you're building. We'll agree on the exact scope and cost together before any paid work starts.",
  sw: g => g
    ? `Ulituambia unataka ${g.youSw}. Tuandikie kwa mistari michache tu — tutakupa mwanga wa hatua inayofuata na kukubaliana kazi kabla chochote hakijaanza.`
    : 'Tuandikie kwa mistari michache kuhusu unachojenga. Tutakubaliana kazi na gharama waziwazi kabla hatujaanza kazi yoyote ya kulipiwa.'
};
let cur = MS.cur;
const chipsEl = $('#chips'), choiceEl = $('#choice'), resEl = $('#result');
const mini = st => `<svg class="mini" viewBox="0 0 120 80" aria-hidden="true">${[0, 1, 2, 3].map(i => {
  const h = 20 + i * 16, cls = i + 1 < st ? 'm-done' : i + 1 === st ? 'm-now' : 'm-todo';
  return `<rect class="${cls}" x="${6 + i * 28}" y="${70 - h}" width="22" height="${h}"/>`;
}).join('')}<rect x="0" y="70" width="120" height="6" fill="#fa770b"/></svg>`;
function renderRouter() {
  const l = lang(), sw = l === 'sw';
  chipsEl.innerHTML = GOALS.map((g, i) => `<button type="button" aria-pressed="${i === cur}" data-i="${i}">${g[l]}</button>`).join('');
  const g = GOALS[cur];
  const pts = sw && g.ptsSw ? g.ptsSw : g.pts;
  choiceEl.textContent = g[l];
  resEl.innerHTML = `<p class="r-say">${sw ? g.saySw : g.say}</p><div class="r-top">${mini(g.st)}<div><p class="r-unit">${g.unit}</p><p class="r-stage">${sw ? 'Hatua' : 'Stage'}: ${STAGES[l][g.st]}</p></div></div><ul class="ticks">${pts.map(p => `<li>${p}</li>`).join('')}</ul><p class="r-first">${FIRST[l]}</p><div class="ctas"><a class="btn b-dark" href="${MS.root}${g.href}">${sw ? g.ctaSw : g.cta}</a><a class="btn b-soft" href="${WA + encodeURIComponent(MS.waText(g))}">WhatsApp</a></div>`;
  resEl.classList.remove('swap');
  void resEl.offsetWidth;
  resEl.classList.add('swap');
}

/* the finale: whatever you chose is carved on the foundation stone */
const stoneGoal = $('#stoneGoal'), stoneTitle = $('#stoneTitle'), finLede = $('#finLede');
function syncFinale() {
  const g = MS.goal(), sw = lang() === 'sw';
  const carved = g ? (sw ? g.stoneSw : g.stone) : (sw ? 'Biashara yako' : 'Your business');
  stoneGoal.textContent = carved;
  stoneGoal.setAttribute('font-size', '30');
  try {
    const w = stoneGoal.getComputedTextLength();
    if (w > 336) stoneGoal.setAttribute('font-size', (30 * 336 / w).toFixed(1));
  } catch (e) { /* not rendered yet */ }
  stoneTitle.textContent = sw ? `Jiwe la msingi lenye maandishi: Jiwe la Msingi, ${carved}, Dar es Salaam` : `A foundation stone inscribed Jiwe la Msingi, ${carved}, Dar es Salaam`;
  finLede.textContent = FIN[lang()](g);
}
chipsEl.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  cur = +b.dataset.i;
  MS.setGoal(cur);
  renderRouter();
  chipsEl.querySelector(`[data-i="${cur}"]`).focus();
});
MS.onGoal(syncFinale);
renderRouter();
syncFinale();

/* four stages: the building goes up one block at a time, never all at once */
const CAPS = {
  en: ['Every strong building starts underground.', 'Build: company structure, licences and legal basics set cleanly from day one.', 'Operate: reliable systems run daily work so the business moves even when you step out.', 'Scale: stronger sales, safer cross-border routes and investor-ready numbers.', 'Transfer: a business that holds its full value whoever holds the keys.'],
  sw: ['Kila jengo imara huanza chini ya ardhi.', 'Jenga: muundo wa kampuni, leseni na taratibu za kisheria zimekaa sawa tangu mwanzo.', 'Endesha: mifumo thabiti inaendesha kazi za kila siku hata ukiwa haupo.', 'Kuza: mauzo imara, masoko ya nje kwa usalama na hesabu zinazovutia mitaji.', 'Kabidhi: biashara inabaki na thamani yake kamili kwa yeyote atakayeshika usukani.']
};
const blocks = $$('#tower .b'), flag = $('#tower .flag'), stagesBox = $('#stages'), stageEls = $$('.stage'), capt = $('#capt'), tabBtns = $$('#tabs button');
let shown = 0, target = 0, stepT = 0;
function paint(n) {
  blocks.forEach((b, i) => {
    b.classList.toggle('built', i < n);
    b.classList.toggle('now', i === n - 1);
    b.classList.toggle('lit', n >= 2 && i < n);
  });
  flag.classList.toggle('up', n === blocks.length);
  stageEls.forEach((s, i) => s.classList.toggle('now', i === n - 1));
  stagesBox.classList.toggle('has-now', n > 0);
  tabBtns.forEach((t, i) => {
    t.classList.toggle('built', i < n);
    if (i === n - 1) t.setAttribute('aria-current', 'step'); else t.removeAttribute('aria-current');
  });
  capt.textContent = CAPS[lang()][n];
}
function stepStage() {
  if (shown === target) { stepT = 0; return; }
  shown += shown < target ? 1 : -1;
  paint(shown);
  stepT = setTimeout(stepStage, 360);
}
function goStage(n) {
  target = n;
  if (reduce) { shown = n; paint(n); return; }
  if (!stepT) stepStage();
}
const stageIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) goStage(+e.target.dataset.i); }), { rootMargin: narrow.matches ? '-58% 0px -37% 0px' : '-45% 0px -50% 0px' });
stageEls.forEach(s => stageIO.observe(s));
tabBtns.forEach((t, i) => t.addEventListener('click', () => stageEls[i].scrollIntoView({ block: 'center' })));
paint(0);

/* unit cards: each picture plays once when it comes into view */
const units = $$('.unit');
if (reduce) units.forEach(u => u.classList.add('in'));
else {
  const artIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); artIO.unobserve(e.target); } }), { threshold: .35 });
  units.forEach(u => artIO.observe(u));
}

/* the four promises fill in word by word as they are read */
const vowsBox = $('#vows'), vowEls = $$('.vow', vowsBox);
let words = [], lastN = -1;
function vowTick() {
  const r = vowsBox.getBoundingClientRect(), vh = innerHeight;
  const n = Math.round(clamp01((vh * .78 - r.top) / (r.height * .95)) * words.length);
  if (n === lastN) return;
  lastN = n;
  words.forEach((w, i) => w.classList.toggle('on', i < n));
}
function buildVows() {
  vowEls.forEach(v => {
    const ws = v.getAttribute(`data-v-${lang()}`).trim().split(/\s+/);
    v.textContent = '';
    ws.forEach((w, i) => {
      const sp = document.createElement('span');
      sp.textContent = w;
      v.append(sp);
      if (i < ws.length - 1) v.append(' ');
    });
  });
  words = $$('.vow span', vowsBox);
  lastN = -1;
  if (reduce) words.forEach(w => w.classList.add('on'));
  else vowTick();
}
buildVows();

/* the stone is lowered onto its plinth when it comes into view */
const stone = $('.stone');
if (reduce) stone.classList.add('in');
else {
  const stoneIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { stone.classList.add('in'); stoneIO.disconnect(); } }), { threshold: .45 });
  stoneIO.observe(stone);
}

/* this year on the stone */
try {
  const yr = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Dar_es_Salaam', year: 'numeric' }).format(new Date());
  $('#stoneFoot').textContent = `DAR ES SALAAM · ${yr}`;
} catch (err) { /* keep the static text */ }

MS.onScroll(() => { if (!reduce) { dayTick(); vowTick(); } });
MS.onLang(l => {
  splitH1();
  renderRouter();
  syncFinale();
  buildVows();
  $$('b', tagsEl).forEach((b, i) => { b.textContent = STAGES[l][i + 1]; });
  tabBtns.forEach((t, i) => { t.textContent = STAGES[l][i + 1]; });
  capt.textContent = CAPS[l][shown];
  dayLabel.textContent = DAY_LABEL[l](dayShown);
  requestAnimationFrame(() => { placeTags(); fitPhone(); });
});
addEventListener('resize', fitPhone);
narrow.addEventListener('change', fitPhone);
fitPhone();
new ResizeObserver(fitPhone).observe(phone);
if (document.fonts) document.fonts.ready.then(() => { fitPhone(); syncFinale(); placeTags(); });
}
