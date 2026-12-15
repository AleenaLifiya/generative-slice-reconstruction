/* Generative Slice Reconstruction — shared site script.
   Edit SITE below to change paper links, statuses, venues or team details: every page reads it. */
'use strict';

const SITE = {
  title: 'Generative Slice Reconstruction',
  subtitle: 'for Accelerated, Patient-Centred MRI',
  email: 'alifiya@ud.ac.ae',
  repo: 'https://github.com/AleenaLifiya/Generative-Slice-Reconstruction-for-Accelerated-Patient-Centered-MRI',
  viewerQuiz: 'https://aleenalifiya.github.io/IR3C-viewer/',
  reviewSite: 'https://aleenalifiya.github.io/mri_reconstruction_review/',
  reviewPaper: '',            // TODO: add the review paper link when it is public
  team: [
    { name: 'Nour Aburaed', aff: 'University of Dubai', ini: 'NA' },
    { name: 'Mohammed Q. Alkhatib', aff: 'University of Dubai', ini: 'MA' },
    { name: 'Aladine Chetouani', aff: 'Université Sorbonne Paris Nord, L2TI', ini: 'AC' },
    { name: 'Marouane Tliba', aff: 'Université Sorbonne Paris Nord, L2TI', ini: 'MT' },
    { name: 'Dr. Ulas Bagci', aff: 'Northwestern University', ini: 'UB' },
    { name: 'Aleena Lifiya Jeffy', aff: 'University of Dubai · American University of Sharjah', ini: 'AJ' },
  ],
  // Order = research journey. status/venue are shown on cards, headers and the progress page.
  projects: [
    { id: 'icspis', n: 1, href: 'projects/icspis.html', tag: 'Classical baselines', venue: 'ICSPIS', status: 'Accepted',
      title: 'How far can classical interpolation go?', short: '13 classical methods benchmarked on two brain-tumour cohorts.',
      img: 'icspis_2023_quadratic' },
    { id: 'euvip', n: 2, href: 'projects/euvip.html', tag: 'Generative diffusion', venue: 'EUVIP', status: 'Accepted',
      title: 'Generating slices with diffusion', short: 'X-Diffusion with an adjacent-slice ControlNet on knee MRI.',
      img: 'cn0_cn' },
    { id: 'residual', n: 3, href: 'projects/residual.html', tag: 'Internal study', venue: 'Bridging experiments', status: 'Completed',
      title: 'From generating to correcting', short: 'Anchor the diffusion model on interpolation and predict only a correction.',
      img: 'brain_x4_sag_corr' },
    { id: 'ir3c', n: 4, href: 'projects/ir3c.html', tag: 'Our model', venue: 'Journal manuscript (BSPC)', status: 'In progress',
      title: 'IR3C: anchor, then correct — in 3-D', short: 'One fast 3-D network, robust to irregular and motion-damaged slice patterns.',
      img: 'brain_x4_sag_ir3c', star: true },
    { id: 'isbi', n: 5, href: 'projects/isbi.html', tag: 'Uncertainty', venue: 'ISBI', status: 'Under review',
      title: 'Can the AI tell us where it is unsure?', short: 'Does calibrated uncertainty survive irregular slice gaps?',
      img: 'uq_case_002_std' },
    { id: 'review', n: 6, href: 'projects/review.html', tag: 'Literature review', venue: 'Journal review', status: 'Under review',
      title: 'Can a learned reconstruction stand in for an acquired image?', short: 'A critical review of 183 AI studies on image-domain MRI reconstruction.',
      panel: '<div style="display:flex;height:100%;align-items:center;justify-content:center;gap:26px;background:#1f1c19;color:#f3efe8;font-family:Fraunces,serif"><div style="text-align:center"><div style="font-size:2.6rem;font-weight:600;line-height:1">183</div><div style="font:600 .7rem Inter;letter-spacing:.14em;text-transform:uppercase;color:#d2b26a;margin-top:6px">studies</div></div><div style="text-align:center"><div style="font-size:2.6rem;font-weight:600;line-height:1">59</div><div style="font:600 .7rem Inter;letter-spacing:.14em;text-transform:uppercase;color:#d2b26a;margin-top:6px">datasets</div></div><div style="text-align:center"><div style="font-size:2.6rem;font-weight:600;line-height:1;color:#e0935c">16%</div><div style="font:600 .7rem Inter;letter-spacing:.14em;text-transform:uppercase;color:#d2b26a;margin-top:6px">real inputs</div></div></div>' },
  ],
};

/* ------------------------------------------------------------------ helpers */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ROOT = document.body.dataset.root || '';
const A = p => ROOT + p;
const el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); e.innerHTML = html; return e; };
const SVGNS = 'http://www.w3.org/2000/svg';
const LOGO = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="5" width="26" height="3" rx="1.5" fill="#2b2622"/><rect x="7" y="11" width="22" height="1.6" rx=".8" fill="#c0662f"/><rect x="7" y="15.2" width="22" height="1.6" rx=".8" fill="#c0662f"/><rect x="7" y="19.4" width="22" height="1.6" rx=".8" fill="#c0662f"/><rect x="3" y="24" width="26" height="3" rx="1.5" fill="#2b2622"/></svg>`;

/* ------------------------------------------------------------------ nav + footer */
function buildNav() {
  const page = document.body.dataset.page || '';
  const projLinks = SITE.projects.map(p =>
    `<a href="${A(p.href)}" class="${p.star ? 'star' : ''}"><i>${p.n}</i><span><b>${p.tag} · ${p.venue}</b><span class="d">${p.title}</span></span></a>`).join('');
  const nav = el('nav', { class: 'nav', 'aria-label': 'Main' }, `
    <div class="wrap">
      <a class="brand" href="${A('index.html')}">${LOGO}<span>Slice Reconstruction<small>Accelerated, patient-centred MRI</small></span></a>
      <button class="burger" aria-label="Menu"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
      <ul>
        <li><a class="l ${page === 'home' ? 'on' : ''}" href="${A('index.html')}">Overview</a></li>
        <li class="has-drop"><button class="l ${SITE.projects.some(p => p.id === page) ? 'on' : ''}" data-drop>Projects ▾</button><div class="drop">${projLinks}</div></li>
        <li><a class="l ${page === 'results' ? 'on' : ''}" href="${A('results.html')}">Results</a></li>
        <li><a class="l ${page === 'progress' ? 'on' : ''}" href="${A('progress.html')}">Progress</a></li>
        <li><a class="l ${page === 'realorai' ? 'on' : ''}" href="${A('realorai.html')}">Real or AI?</a></li>
        <li><a class="l ${page === 'team' ? 'on' : ''}" href="${A('team.html')}">Team</a></li>
        <li><a class="l cta" href="${A('explore.html')}">Explore scans</a></li>
      </ul>
    </div>`);
  document.body.prepend(nav);
  $('.burger', nav).onclick = () => nav.classList.toggle('open');
  const dl = $('.has-drop', nav);
  $('[data-drop]', nav).onclick = e => { e.stopPropagation(); dl.classList.toggle('open'); };
  document.addEventListener('click', () => dl.classList.remove('open'));

  const f = el('footer', { class: 'f' }, `
    <div class="wrap">
      <div>
        <div class="brand" style="color:var(--ivory)">${LOGO.replace(/#2b2622/g, '#f3efe8')}<span>${SITE.title}<small style="color:#8f867c">${SITE.subtitle}</small></span></div>
        <p style="margin-top:14px">A research programme at the University of Dubai with Université Sorbonne Paris Nord: scan fewer MRI slices, and let AI rebuild the rest — faithfully, quickly, and with a warning where it is unsure.</p>
        <p class="small">Contact: <a style="display:inline" href="mailto:${SITE.email}">${SITE.email}</a></p>
      </div>
      <div><h4>Projects</h4>${SITE.projects.map(p => `<a href="${A(p.href)}">${p.n}. ${p.tag}</a>`).join('')}</div>
      <div><h4>Explore</h4>
        <a href="${A('explore.html')}">Interactive scan explorer</a>
        <a href="${A('realorai.html')}">Real or AI? DICOM challenge</a>
        <a href="${A('results.html')}">Results</a>
        <a href="${A('progress.html')}">Progress &amp; timeline</a>
        <a href="${A('team.html')}">Team</a>
        <a href="${SITE.viewerQuiz}" target="_blank" rel="noopener">Real or reconstructed? (quiz)</a>
        <a href="${SITE.reviewSite}" target="_blank" rel="noopener">Review paper website</a>
      </div>
      <div class="fine">All results are retrospective simulations on public research datasets (BraTS 2021/2023 &amp; BraTS-Africa, IXI, OAI / OAI-ZIB), evaluated on held-out test scans. Research prototype — not a medical device and not for clinical use.</div>
    </div>`);
  document.body.append(f);
}

/* decorative slice-stack stripes: 1 kept line in every 4 */
function stripes() {
  $$('.stripes').forEach(s => {
    let h = '';
    for (let i = 0; i < 80; i++) {
      const y = i * 5 + 2, keep = i % 4 === 0;
      h += `<rect x="${keep ? 0 : 90}" y="${y}" width="${keep ? 400 : 310}" height="${keep ? 1.6 : .7}" fill="${keep ? '#5e4f3a' : '#3a342e'}"/>`;
    }
    s.setAttribute('viewBox', '0 0 400 400'); s.setAttribute('preserveAspectRatio', 'none'); s.innerHTML = h;
  });
}

function reveal() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(e => io.observe(e));
}

function lightbox() {
  const lb = el('div', { class: 'lb' }, '<img alt="">');
  document.body.append(lb);
  lb.onclick = () => lb.classList.remove('on');
  document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('on'); });
  $$('img.zoomable, .zoomable img').forEach(i => i.addEventListener('click', () => { $('img', lb).src = i.src; lb.classList.add('on'); }));
}

/* project cards from SITE.projects: <div data-project-cards></div> */
function projectCards() {
  $$('[data-project-cards]').forEach(box => {
    box.innerHTML = SITE.projects.map(p => `
      <a class="pcard rv ${p.star ? 'star' : ''}" href="${A(p.href)}">
        <div class="im">${p.panel || `<img loading="lazy" src="${A('assets/img/' + p.img + '.webp')}" alt="">`}</div>
        <div class="bd"><div><span class="pill ${p.star ? 'ai' : 'gold'}">${p.n} · ${p.tag}</span></div>
          <h3>${p.title}</h3><p>${p.short}</p>
          <span class="small muted">${p.venue} · ${p.status}</span>
          <span class="go">Read more →</span></div>
      </a>`).join('');
  });
  // header pills on project pages
  const me = SITE.projects.find(p => p.id === document.body.dataset.page);
  const mr = $('[data-meta]');
  if (me && mr) mr.innerHTML = `<span class="pill ${me.star ? 'ai' : 'gold'}"><span class="dot"></span>Step ${me.n} of ${SITE.projects.length} · ${me.tag}</span><span class="pill">${me.venue}</span><span class="pill">${me.status}</span>` + mr.innerHTML;
  // prev / next
  const pn = $('[data-prevnext]');
  if (me && pn) {
    const i = SITE.projects.indexOf(me), pv = SITE.projects[i - 1], nx = SITE.projects[i + 1];
    pn.innerHTML = (pv ? `<a href="${A(pv.href)}"><small>← Previous step</small><b>${pv.title}</b></a>` : `<a href="${A('index.html')}"><small>← Back</small><b>Project overview</b></a>`) +
      (nx ? `<a class="n" href="${A(nx.href)}"><small>Next step →</small><b>${nx.title}</b></a>` : `<a class="n" href="${A('progress.html')}"><small>Next →</small><b>Progress &amp; timeline</b></a>`);
  }
  $$('[data-link]').forEach(a => { const v = SITE[a.dataset.link]; if (v) a.href = v; else a.style.display = 'none'; });
}

/* ------------------------------------------------------------------ swipe comparator
   <div class="swipe" data-a="img left" data-b="img right" data-la="Linear" data-lb="Our model"></div> */
function swipes() {
  $$('.swipe').forEach(s => {
    const a = s.dataset.a, b = s.dataset.b;
    s.innerHTML = `<img src="${a}" alt=""><div class="top"><img src="${b}" alt=""></div><div class="bar"></div><div class="knob">‹ ›</div>
      <span class="lab l">${s.dataset.la || ''}</span><span class="lab r">${s.dataset.lb || ''}</span>`;
    const set = x => {
      const r = s.getBoundingClientRect(), p = Math.max(0, Math.min(1, (x - r.left) / r.width)) * 100;
      $('.top', s).style.clipPath = `inset(0 0 0 ${p}%)`; $('.bar', s).style.left = p + '%'; $('.knob', s).style.left = p + '%';
    };
    let drag = false;
    s.addEventListener('pointerdown', e => { drag = true; s.setPointerCapture(e.pointerId); set(e.clientX); });
    s.addEventListener('pointermove', e => { if (drag || e.pointerType === 'mouse') set(e.clientX); });
    s.addEventListener('pointerup', () => drag = false);
    s.setSwipe = (na, nb, la, lb) => { $('img', s).src = na; $('.top img', s).src = nb; $('.lab.l', s).textContent = la; $('.lab.r', s).textContent = lb; };
  });
}

/* ------------------------------------------------------------------ MRI viewer
   <div class="viewer" data-cases="brats_case_06,knee_case_04" data-view="across" data-compare="linear|ours"></div> */
const VOL = {};
let CASES = null;
function xhr(url, type, onp) {
  return new Promise((res, rej) => {
    const x = new XMLHttpRequest(); x.open('GET', url); x.responseType = type;
    x.onprogress = e => { if (e.lengthComputable && onp) onp(e.loaded / e.total); };
    x.onload = () => (x.status === 200 || x.status === 0) && x.response ? res(x.response) : rej(new Error(url + ' ' + x.status));
    x.onerror = () => rej(new Error(url)); x.send();
  });
}
async function getCases() {
  if (!CASES) CASES = xhr(A('assets/data/cases.json'), 'json');
  return CASES;
}
async function fetchU8(url, onp) {
  const raw = new Uint8Array(await xhr(url, 'arraybuffer', onp));
  // GitHub Pages may already decode .gz transparently; detect the gzip magic number
  if (raw[0] === 0x1f && raw[1] === 0x8b) {
    const ds = new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Uint8Array(await new Response(ds).arrayBuffer());
  }
  return raw;
}
async function loadCase(meta, onp) {
  if (VOL[meta.id]) return VOL[meta.id];
  const parts = ['gt', 'linear', 'ours'], prog = [0, 0, 0];
  const arrs = await Promise.all(parts.map((p, i) => fetchU8(A(`assets/vol/${meta.id}/${p}.u8.gz`), f => { prog[i] = f; onp && onp(prog.reduce((a, b) => a + b) / 3); })));
  const v = { gt: arrs[0], linear: arrs[1], ours: arrs[2] };
  const [Z, Y, X] = meta.shape_zyx;
  const tpN = { x: X, y: Y, z: Z }[meta.tp_axis];
  v.kept = new Uint8Array(tpN); meta.kept.forEach(k => { if (k < tpN) v.kept[k] = 1; });
  VOL[meta.id] = v; return v;
}
// magma-like colormap for error maps
const MAGMA = [[0, 0, 4], [40, 11, 84], [101, 21, 110], [159, 42, 99], [212, 72, 66], [245, 125, 21], [250, 193, 39], [252, 255, 164]];
function cmap(t) { t = Math.max(0, Math.min(1, t)) * (MAGMA.length - 1); const i = Math.min(MAGMA.length - 2, Math.floor(t)), f = t - i, a = MAGMA[i], b = MAGMA[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }

const NAMES = { sparse: 'Scanned slices only', linear: 'Linear interpolation', ours: 'Our model (IR3C)', gt: 'Real full scan' };
const SHORT = { sparse: 'Scanned', linear: 'Linear', ours: 'Our model', gt: 'Real' };
const PLANE = { ax: 'Axial', cor: 'Coronal', sag: 'Sagittal' };

class Viewer {
  constructor(root) {
    this.root = root; this.compact = root.classList.contains('compact');
    this.ids = (root.dataset.cases || '').split(',').filter(Boolean);
    this.method = root.dataset.method || 'ours';
    this.viewKind = root.dataset.view || 'across';      // across | across2 | inplane
    this.compare = root.dataset.compare || '';          // e.g. "linear|ours"
    this.err = false; this.split = .5; this.play = null;
    this.build(); this.init();
  }
  build() {
    const r = this.root;
    r.innerHTML = `
      <div>
        <div class="v-stage" tabindex="0" aria-label="MRI slice viewer"><canvas></canvas>
          <span class="v-tag l"></span><span class="v-tag r ai"></span><span class="v-tag miss"></span><div class="v-split" style="display:none"></div>
          <div class="v-load"><span>Loading 3-D scan…</span><div class="bar"><i></i></div></div></div>
        ${this.compact ? `<div class="v-under"><div class="seg" data-k="cmp"></div></div>` : ''}
      </div>
      <div class="v-side">
        <div><h4>Scan</h4><select data-k="case"></select></div>
        <div><h4>Show</h4><div class="seg" data-k="method">
          ${['sparse', 'linear', 'ours', 'gt'].map(m => `<button data-v="${m}" class="${m === 'ours' ? 'ai' : ''}">${SHORT[m]}</button>`).join('')}</div></div>
        <div><h4>Side-by-side swipe</h4><div class="seg" data-k="compare">
          <button data-v="">Off</button><button data-v="linear|ours">Linear | Ours</button><button data-v="ours|gt">Ours | Real</button><button data-v="sparse|ours">Scanned | Ours</button></div></div>
        <div><h4>View</h4><div class="seg" data-k="view"></div></div>
        <div><h4>Position <span class="pos" style="color:var(--ivory2);letter-spacing:0;text-transform:none;font-weight:500"></span></h4>
          <input type="range" class="v-range" min="0" max="1" value="0"><div class="v-ticks"></div>
          <div style="display:flex;gap:8px;margin-top:8px"><button class="btn ghost" data-k="play" style="padding:7px 14px;font-size:.82rem">▶ Play</button>
          <label class="v-check"><input type="checkbox" data-k="err"> Error map</label></div></div>
        <div><h4>This scan</h4><div class="v-metric"></div></div>
        <p class="v-help">Drag on the image to move the swipe line. Bright error = large difference from the real scan. Gold ticks mark slices that were actually scanned; everything between them is reconstructed.</p>
      </div>`;
    this.stage = $('.v-stage', r); this.cv = $('canvas', r); this.ctx = this.cv.getContext('2d');
    this.range = $('.v-range', r); this.ticks = $('.v-ticks', r);
    if (this.compact) {
      const c = $('.v-under .seg', r);
      c.innerHTML = [['sparse|ours', 'Scanned | Ours'], ['linear|ours', 'Linear | Ours'], ['ours|gt', 'Ours | Real']].map(([v, t]) => `<button data-v="${v}">${t}</button>`).join('');
      c.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { this.compare = b.dataset.v; this.sync(); this.draw(); } });
    }
    $('[data-k=method]', r).addEventListener('click', e => { const b = e.target.closest('button'); if (b) { this.method = b.dataset.v; this.compare = ''; this.sync(); this.draw(); } });
    $('[data-k=compare]', r).addEventListener('click', e => { const b = e.target.closest('button'); if (b) { this.compare = b.dataset.v; this.sync(); this.draw(); } });
    $('[data-k=view]', r).addEventListener('click', e => { const b = e.target.closest('button'); if (b) { this.viewKind = b.dataset.v; this.resetPos(); this.sync(); this.draw(); } });
    $('[data-k=case]', r).addEventListener('change', e => this.open(e.target.value));
    $('[data-k=err]', r).addEventListener('change', e => { this.err = e.target.checked; this.draw(); });
    $('[data-k=play]', r).addEventListener('click', () => this.togglePlay());
    this.range.addEventListener('input', () => { this.pos = +this.range.value; this.draw(); });
    let drag = false;
    const sx = e => { const b = this.cv.getBoundingClientRect(); this.split = Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)); this.draw(); };
    this.stage.addEventListener('pointerdown', e => { if (!this.compare) return; drag = true; this.stage.setPointerCapture(e.pointerId); sx(e); });
    this.stage.addEventListener('pointermove', e => { if (this.compare && (drag || e.pointerType === 'mouse')) sx(e); });
    this.stage.addEventListener('pointerup', () => drag = false);
    this.stage.addEventListener('keydown', e => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') { this.step(1); e.preventDefault(); }
      if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') { this.step(-1); e.preventDefault(); }
    });
    new ResizeObserver(() => this.draw()).observe(this.stage);
  }
  async init() {
    const all = await getCases();
    this.all = this.ids.length ? this.ids.map(i => all.find(c => c.id === i)).filter(Boolean) : all;
    $('[data-k=case]', this.root).innerHTML = this.all.map(c => `<option value="${c.id}">${c.label} · 1 in ${c.factor} slices kept</option>`).join('');
    const lazy = this.root.dataset.lazy !== undefined;
    if (!lazy) return this.open(this.all[0].id);
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); this.open(this.all[0].id); } }, { rootMargin: '300px' });
    io.observe(this.root);
  }
  async open(id) {
    this.meta = this.all.find(c => c.id === id); $('[data-k=case]', this.root).value = id;
    const ld = $('.v-load', this.root); ld.style.display = 'flex';
    this.v = await loadCase(this.meta, f => $('.v-load i', this.root).style.width = (f * 100).toFixed(0) + '%');
    ld.style.display = 'none';
    const tp = this.meta.tp_axis;
    this.views = tp === 'z' ? { inplane: 'ax', across: 'cor', across2: 'sag' } : tp === 'x' ? { inplane: 'sag', across: 'cor', across2: 'ax' } : { inplane: 'cor', across: 'ax', across2: 'sag' };
    $('[data-k=view]', this.root).innerHTML = [['across', `Across slices · ${PLANE[this.views.across]}`], ['across2', `Across · ${PLANE[this.views.across2]}`], ['inplane', `One slice · ${PLANE[this.views.inplane]}`]]
      .map(([v, t]) => `<button data-v="${v}">${t}</button>`).join('');
    const m = this.meta;
    $('.v-metric', this.root).innerHTML = `
      <span></span><span class="small">PSNR</span><span class="small">SSIM</span>
      <span>Linear</span><b>${m.psnr_lin.toFixed(1)} dB</b><b>${m.ssim_lin.toFixed(3)}</b>
      <span>Our model</span><b class="ai">${m.psnr_ours.toFixed(1)} dB</b><b class="ai">${m.ssim_ours.toFixed(3)}</b>
      <span style="grid-column:1/-1;font-size:.76rem;color:#8f867c;margin-top:4px">${m.n_kept} of ${m.n_slices} slices scanned. PSNR on reconstructed voxels inside the anatomy. Held-out test subject.</span>`;
    this.resetPos(); this.sync(); this.draw();
  }
  plane() { return this.views[this.viewKind]; }
  resetPos() {
    if (!this.meta) return;
    const [Z, Y, X] = this.meta.shape_zyx, p = this.plane();
    const n = { ax: Z, cor: Y, sag: X }[p];
    this.range.max = n - 1;
    let pos = Math.floor(n / 2);
    if (this.viewKind === 'inplane') {             // start on a never-scanned slice in the middle of a gap
      const k = this.meta.kept, mid = k.findIndex(v => v >= n / 2);
      if (mid > 0) pos = Math.round((k[mid - 1] + k[mid]) / 2);
    } else if (this.meta.dataset === 'BraTS') pos = Math.floor(n * (p === 'sag' ? .42 : .55));
    this.pos = Math.min(n - 1, pos); this.range.value = this.pos;
    // ticks only make sense when moving along the through-plane axis
    this.ticks.innerHTML = this.viewKind === 'inplane' ? this.meta.kept.map(k => `<i style="left:${(k / (n - 1) * 100).toFixed(2)}%"></i>`).join('') + '<i class="cur"></i>' : '';
  }
  step(d) { this.pos = Math.max(0, Math.min(+this.range.max, this.pos + d)); this.range.value = this.pos; this.draw(); }
  togglePlay() {
    const b = $('[data-k=play]', this.root);
    if (this.play) { clearInterval(this.play); this.play = null; b.textContent = '▶ Play'; return; }
    b.textContent = '❚❚ Pause'; let dir = 1;
    this.play = setInterval(() => { if (this.pos >= +this.range.max) dir = -1; if (this.pos <= 0) dir = 1; this.step(dir); }, 70);
  }
  sync() {
    const r = this.root;
    $$('[data-k=method] button', r).forEach(b => b.classList.toggle('on', !this.compare && b.dataset.v === this.method));
    $$('[data-k=compare] button, .v-under .seg button', r).forEach(b => b.classList.toggle('on', b.dataset.v === this.compare));
    $$('[data-k=view] button', r).forEach(b => b.classList.toggle('on', b.dataset.v === this.viewKind));
  }
  // render one method into an ImageData of the current plane
  slice(method, W, H, get) {
    const v = this.v, img = new ImageData(W, H), d = img.data, gt = v.gt, src = method === 'sparse' ? v.gt : v[method];
    const err = this.err && method !== 'gt';
    for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) {
      const [idx, t] = get(r, c), o = (r * W + c) * 4;
      if (method === 'sparse' && !v.kept[t]) { d[o] = 24; d[o + 1] = 21; d[o + 2] = 19; d[o + 3] = 255; continue; }
      if (err) { const e = Math.abs(src[idx] - gt[idx]) / 255 / 0.25, [R, G, B] = cmap(e); d[o] = R; d[o + 1] = G; d[o + 2] = B; }
      else { const g = src[idx]; d[o] = d[o + 1] = d[o + 2] = g; }
      d[o + 3] = 255;
    }
    return img;
  }
  draw() {
    if (!this.v) return;
    const [Z, Y, X] = this.meta.shape_zyx, [sx, sy, sz] = this.meta.spacing_xyz, p = this.plane(), s = this.pos, tp = this.meta.tp_axis;
    let W, H, mmW, mmH, get;
    const T = (z, y, x) => tp === 'z' ? z : tp === 'x' ? x : y;
    if (p === 'ax') { W = X; H = Y; mmW = X * sx; mmH = Y * sy; get = (r, c) => { const y = Y - 1 - r; return [(s * Y + y) * X + c, T(s, y, c)]; }; }
    if (p === 'cor') { W = X; H = Z; mmW = X * sx; mmH = Z * sz; get = (r, c) => { const z = Z - 1 - r; return [(z * Y + s) * X + c, T(z, s, c)]; }; }
    if (p === 'sag') { W = Y; H = Z; mmW = Y * sy; mmH = Z * sz; get = (r, c) => { const z = Z - 1 - r; return [(z * Y + c) * X + s, T(z, c, s)]; }; }
    this.cv.width = W; this.cv.height = H;
    const box = this.stage.getBoundingClientRect(), k = Math.min(box.width / mmW, box.height / mmH);
    this.cv.style.width = (mmW * k) + 'px'; this.cv.style.height = (mmH * k) + 'px';
    const tagL = $('.v-tag.l', this.root), tagR = $('.v-tag.r', this.root), miss = $('.v-tag.miss', this.root), spl = $('.v-split', this.root);
    if (this.compare) {
      const [a, b] = this.compare.split('|');
      const ia = this.slice(a, W, H, get), ib = this.slice(b, W, H, get), cut = Math.round(this.split * W);
      for (let r = 0; r < H; r++) ib.data.set(ia.data.subarray(r * W * 4, (r * W + cut) * 4), r * W * 4);
      this.ctx.putImageData(ib, 0, 0);
      tagL.textContent = SHORT[a] === 'Our model' ? 'Our model' : NAMES[a]; tagR.textContent = NAMES[b]; tagR.style.display = '';
      tagR.classList.toggle('ai', b === 'ours'); tagL.classList.toggle('ai', a === 'ours');
      const cb = this.cv.getBoundingClientRect(), sb = this.stage.getBoundingClientRect();
      spl.style.display = ''; spl.style.left = (cb.left - sb.left + this.split * cb.width) + 'px';
    } else {
      this.ctx.putImageData(this.slice(this.method, W, H, get), 0, 0);
      tagL.textContent = NAMES[this.method] + (this.err && this.method !== 'gt' ? ' · error' : ''); tagL.classList.toggle('ai', this.method === 'ours');
      tagR.style.display = 'none'; spl.style.display = 'none';
    }
    // acquired-slice marks on the edge of across-slice views
    if (this.viewKind !== 'inplane') {
      this.ctx.fillStyle = 'rgba(210,178,106,.95)';
      const along = (p === 'cor' || p === 'sag') ? (tp === 'z' ? 'rows' : 'cols') : (tp === 'x' ? 'cols' : 'rows');
      const n = along === 'rows' ? H : W, tick = Math.max(2, Math.round(Math.min(W, H) * .025));
      for (const kk of this.meta.kept) {
        if (along === 'rows') { const r = (p === 'ax') ? Y - 1 - kk : Z - 1 - kk; if (r >= 0 && r < n) this.ctx.fillRect(0, r, tick, 1); }
        else if (kk < n) this.ctx.fillRect(kk, H - tick, 1, tick);
      }
      miss.style.display = 'none';
    } else {
      const kept = this.v.kept[s];
      miss.style.display = ''; miss.classList.toggle('kept', !!kept);
      miss.textContent = kept ? `Slice ${s + 1}: scanned` : `Slice ${s + 1}: never scanned — reconstructed`;
      const cur = $('.v-ticks .cur', this.root); if (cur) cur.style.left = (s / (+this.range.max) * 100) + '%';
    }
    const ps = $('.pos', this.root); if (ps) ps.textContent = `· ${PLANE[p]} ${s + 1} / ${+this.range.max + 1}`;
  }
}

/* ------------------------------------------------------------------ chart helpers (SVG) */
const tip = (() => { let t; return { show(html, e) { t = t || document.body.appendChild(el('div', { class: 'tip' })); t.innerHTML = html; t.style.display = 'block'; t.style.left = Math.min(innerWidth - 270, e.clientX + 14) + 'px'; t.style.top = (e.clientY + 14) + 'px'; }, hide() { if (t) t.style.display = 'none'; } }; })();
function svg(w, h) { const s = document.createElementNS(SVGNS, 'svg'); s.setAttribute('viewBox', `0 0 ${w} ${h}`); return s; }
function S(tag, a, txt) { const e = document.createElementNS(SVGNS, tag); for (const k in a) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; return e; }
function nice(lo, hi, n = 5) { const st = Math.pow(10, Math.floor(Math.log10((hi - lo) / n))); const c = [1, 2, 2.5, 5, 10].map(m => m * st).find(x => (hi - lo) / x <= n) || st * 10; const a = Math.floor(lo / c) * c, out = []; for (let v = a; v <= hi + 1e-9; v += c) out.push(+v.toFixed(6)); return out; }

/* line chart: series = [{name, color, values:[..], bold, dash}] */
function lineChart(box, opts) { box._redraw = () => lineChart_(box, opts); lineChart_(box, opts); }
function lineChart_(box, { xs, xlabels, series, ylab, xlab, ymin, ymax, w = 640, h = 340, fmt = v => v.toFixed(2), unit = ' dB', endLabels = true }) {
  box.innerHTML = '';
  w = Math.max(340, Math.round(box.clientWidth || w)); if (w > 900) h = Math.round(h * 1.12);
  const L = 52, R = endLabels ? (w < 520 ? 120 : 170) : 16, Tp = 14, B = 46, s = svg(w, h);
  const all = series.flatMap(d => d.values).filter(v => v != null);
  const lo = ymin ?? Math.floor(Math.min(...all) - .5), hi = ymax ?? Math.ceil(Math.max(...all) + .5);
  const X = i => L + i / (xs.length - 1) * (w - L - R), Y = v => Tp + (1 - (v - lo) / (hi - lo)) * (h - Tp - B);
  for (const v of nice(lo, hi)) { if (v < lo || v > hi) continue; s.append(S('line', { x1: L, x2: w - R, y1: Y(v), y2: Y(v), stroke: '#e6dfd4' }), S('text', { x: L - 8, y: Y(v) + 4, 'text-anchor': 'end', 'font-size': 12, fill: '#8b8279' }, v)); }
  xs.forEach((x, i) => s.append(S('text', { x: X(i), y: h - B + 20, 'text-anchor': 'middle', 'font-size': 12, fill: '#8b8279' }, xlabels ? xlabels[i] : x)));
  if (xlab) s.append(S('text', { x: (L + w - R) / 2, y: h - 6, 'text-anchor': 'middle', 'font-size': 12.5, 'font-weight': 600, fill: '#5a524b' }, xlab));
  if (ylab) s.append(S('text', { transform: `translate(14 ${(Tp + h - B) / 2}) rotate(-90)`, 'text-anchor': 'middle', 'font-size': 12.5, 'font-weight': 600, fill: '#5a524b' }, ylab));
  // end labels, de-overlapped
  const ends = series.map(d => ({ d, y: Y(d.values[d.values.length - 1]) })).sort((a, b) => a.y - b.y);
  for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 15) ends[i].y = ends[i - 1].y + 15;
  for (const d of series) {
    const pts = d.values.map((v, i) => v == null ? null : [X(i), Y(v)]).filter(Boolean);
    s.append(S('polyline', { fill: 'none', stroke: d.color, 'stroke-width': d.bold ? 3.4 : 2, 'stroke-dasharray': d.dash || '', points: pts.map(p => p.join(',')).join(' '), 'stroke-linejoin': 'round' }));
    d.values.forEach((v, i) => {
      if (v == null) return;
      const c = S('circle', { cx: X(i), cy: Y(v), r: d.bold ? 5 : 4, fill: d.color, stroke: '#fff', 'stroke-width': 1.5, style: 'cursor:pointer' });
      c.addEventListener('mousemove', e => tip.show(`<div>${d.name}</div><b>${fmt(v)}${unit}</b> · ${xlabels ? xlabels[i] : xs[i]}`, e)); c.addEventListener('mouseleave', tip.hide);
      s.append(c);
    });
  }
  if (endLabels) for (const { d, y } of ends) s.append(S('text', { x: w - R + 10, y: y + 4, 'font-size': 12.5, 'font-weight': d.bold ? 700 : 500, fill: d.bold ? '#9a4f22' : '#2b2622' }, d.name));
  box.append(s);
}

/* horizontal bar chart: rows = [{name, value, color, bold, note}] */
function barChart(box, opts) { box._redraw = () => barChart_(box, opts); barChart_(box, opts); }
function barChart_(box, { rows, w = 640, rowH = 30, lo = 0, hi, fmt = v => v.toFixed(2), unit = '', label = '', log = false, ref = null, refLab = '' }) {
  box.innerHTML = '';
  w = Math.max(320, Math.round(box.clientWidth || w));
  const L = w < 480 ? 120 : 170, R = 70, Tp = 8, B = label ? 40 : 14, h = Tp + rows.length * rowH + B, s = svg(w, h);
  hi = hi ?? Math.max(...rows.map(r => r.value)) * 1.05;
  const f = v => log ? (Math.log10(v) - Math.log10(lo)) / (Math.log10(hi) - Math.log10(lo)) : (v - lo) / (hi - lo);
  const X = v => L + Math.max(0, f(v)) * (w - L - R);
  const ticks = log ? [0.1, 0.3, 1, 3, 10, 30].filter(v => v >= lo && v <= hi) : nice(lo, hi, 5).filter(v => v >= lo && v <= hi);
  for (const v of ticks) s.append(S('line', { x1: X(v), x2: X(v), y1: Tp, y2: Tp + rows.length * rowH, stroke: '#e6dfd4' }), S('text', { x: X(v), y: Tp + rows.length * rowH + 16, 'text-anchor': 'middle', 'font-size': 11.5, fill: '#8b8279' }, v));
  if (label) s.append(S('text', { x: (L + w - R) / 2, y: h - 6, 'text-anchor': 'middle', 'font-size': 12.5, 'font-weight': 600, fill: '#5a524b' }, label));
  rows.forEach((r, i) => {
    const y = Tp + i * rowH;
    s.append(S('text', { x: L - 10, y: y + rowH / 2 + 4, 'text-anchor': 'end', 'font-size': 12.5, 'font-weight': r.bold ? 700 : 500, fill: r.bold ? '#9a4f22' : '#2b2622' }, r.name));
    const bar = S('rect', { x: L, y: y + 5, width: 0, height: rowH - 10, rx: 4, fill: r.color || '#aaa298', style: 'transition:width .6s ease' });
    s.append(bar); requestAnimationFrame(() => requestAnimationFrame(() => bar.setAttribute('width', Math.max(1, X(r.value) - L))));
    s.append(S('text', { x: X(r.value) + 6, y: y + rowH / 2 + 4, 'font-size': 12, 'font-weight': r.bold ? 700 : 500, fill: '#2b2622' }, fmt(r.value) + unit));
    bar.addEventListener('mousemove', e => tip.show(`${r.name}<br><b>${fmt(r.value)}${unit}</b>${r.note ? '<br>' + r.note : ''}`, e)); bar.addEventListener('mouseleave', tip.hide);
  });
  if (ref != null) { s.append(S('line', { x1: X(ref), x2: X(ref), y1: Tp - 4, y2: Tp + rows.length * rowH, stroke: '#2b2622', 'stroke-dasharray': '4 3', 'stroke-width': 1.5 })); if (refLab) s.append(S('text', { x: X(ref) + 4, y: Tp + 6, 'font-size': 11, fill: '#2b2622', 'font-weight': 600 }, refLab)); }
  box.append(s);
}

/* segmented control helper: <div class="seg" data-ctrl="name"> buttons with data-v */
function segCtrl(node, onChange) {
  node.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('button', node).forEach(x => x.classList.toggle('on', x === b)); onChange(b.dataset.v); });
}
let IR3C = null;
const getIR3C = () => IR3C || (IR3C = xhr(A('assets/data/ir3c.json'), 'json'));

const COL = { lin: '#aaa298', ours: '#c0662f', dl: '#6d7f8c', saint: '#6d7f8c', i3: '#8aa0ad', arssr: '#b5a07a', dcsrn: '#c9bfb2', bic: '#c9bfb2' };

/* rejection chart (home + IR3C page): <div data-chart="rejection" data-detail></div> */
async function rejectionChart(box) {
  const D = await getIR3C(), detail = box.hasAttribute('data-detail');
  const st = { ds: 'BraTS-GLI', pat: 'burst', R: 4 };
  const plot = $('.plot', box);
  const draw = () => {
    const rows = D.rejection[st.ds].filter(r => r.R === st.R && (r.rejected === 0 || r.pattern === st.pat)).sort((a, b) => a.rejected - b.rejected);
    const g = k => rows.map(r => r.psnr[k]);
    const dlKeys = ['SAINT-imp', 'SAINT-sub', 'I3Net-imp', 'I3Net-sub', 'ArSSR', 'DCSRN'];
    const series = detail ? [
      { name: 'Linear', color: COL.lin, values: g('Linear') },
      { name: 'Bicubic', color: '#cfc6b8', values: g('Bicubic'), dash: '4 3' },
      { name: 'SAINT', color: COL.saint, values: g('SAINT-imp') },
      { name: 'I³Net', color: COL.i3, values: g('I3Net-imp') },
      { name: 'ArSSR', color: COL.arssr, values: g('ArSSR') },
      { name: 'DCSRN', color: COL.dcsrn, values: g('DCSRN'), dash: '2 3' },
      { name: 'IR3C (ours)', color: COL.ours, values: g('IR3C'), bold: true }]
      : [{ name: 'Linear interpolation', color: COL.lin, values: g('Linear') },
         { name: 'Best deep-learning baseline', color: COL.dl, values: rows.map(r => Math.max(...dlKeys.map(k => r.psnr[k]))) },
         { name: 'Our model', color: COL.ours, values: g('IR3C'), bold: true }];
    lineChart(plot, { xs: rows.map(r => r.rejected), xlabels: rows.map(r => r.rejected + '%'), series, ylab: 'PSNR (dB)', xlab: `slices discarded for motion (${st.pat === 'burst' ? 'in bursts' : 'at random'})` });
    const last = rows[rows.length - 1], best = Math.max(...Object.keys(last.psnr).filter(k => k !== 'IR3C').map(k => last.psnr[k]));
    const lead = $('.lead-n', box); if (lead) lead.textContent = `+${(last.psnr.IR3C - best).toFixed(1)} dB`;
  };
  $$('[data-ctrl]', box).forEach(c => segCtrl(c, v => { st[c.dataset.ctrl] = isNaN(+v) ? v : +v; draw(); }));
  draw();
}

let _rz; addEventListener('resize', () => { clearTimeout(_rz); _rz = setTimeout(() => document.querySelectorAll('.plot').forEach(b => b._redraw && b._redraw()), 150); });
/* ------------------------------------------------------------------ boot */
buildNav(); stripes(); projectCards(); swipes(); reveal(); lightbox();
$$('.viewer').forEach(v => new Viewer(v));
$$('[data-chart=rejection]').forEach(rejectionChart);
window.SITE = SITE; window.lineChart = lineChart; window.barChart = barChart; window.segCtrl = segCtrl; window.getIR3C = getIR3C; window.COL = COL; window.$ = $; window.$$ = $$;
document.dispatchEvent(new Event('site-ready'));
