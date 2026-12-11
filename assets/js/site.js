/* Hero figure: the ship-data warehouse as three trays. Drawn on the Hairline kernel (hairline.js). */
(() => {
  const stage = document.getElementById('stage'), caption = document.getElementById('read');
  if (!stage || !window.HL && typeof HL === 'undefined') return;
  const { Cam, fit, proj, facing, rings, prism, solid, put, spring, stepS, mk, register, pointer, inject, clamp, lerp } = HL;
  const EXT = 112, TH = 5, REST = 36;
  const REST_TEXT = caption.textContent;
  const TEXT = ['Raw: 15.8 million ship messages', 'Clean: 9.1 million positions', 'Served: 8 questions answered'];

  inject(document);
  stage.setAttribute('data-hairline', 'warehouse');
  stage.setAttribute('role', 'img');
  stage.setAttribute('aria-label', 'Line drawing of three stacked trays: many scattered crates of raw data, fewer tidy crates of clean data, and four bars of finished results.');
  const svg = mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, stage);

  // [x, y, width, depth, height] on each tray, bottom to top
  const raw = [];
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
    const n = (i * 7 + j * 11) % 5;
    raw.push([7 + i * 21 + (n - 2) * 1.2, 7 + j * 21 + ((n * 3) % 5 - 2) * 1.2, 12 + (n % 3), 12 + ((n + 1) % 3), 4 + n * 2]);
  }
  const clean = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) clean.push([14 + i * 30, 14 + j * 30, 22, 22, 9]);
  const served = [[14, 46, 16, 20, 12], [37, 46, 16, 20, 20], [60, 46, 16, 20, 30], [83, 46, 16, 20, 42]];

  const C = Cam(45, 0.5, 1.7);
  fit(C, [[0, 0, -TH], [EXT, 0, -TH], [0, EXT, -TH], [EXT, EXT, -TH], [0, 0, 2 * 50 + 14]], 200, 160);
  const P = proj(C), front = facing(C);

  const layers = [raw, clean, served].map((items, k) => {
    const g = mk('g', {}, svg);
    const make = ([x, y, w, d, h], r, b) => { const [ring, inner] = rings(x, y, x + w, y + d, r, b); return { ring, inner, h, el: solid(g) }; };
    const plate = make([0, 0, EXT, EXT, 0], 9, 2.2);
    const boxes = items.slice().sort((a, b) => a[0] + a[1] - b[0] - b[1]).map((it) => make(it, 2.4, 0.9));
    return { plate, boxes, z: spring(k * REST, { eps: 0.04 }), drawn: NaN };
  });

  let picked = -1;
  const paint = () => layers.forEach((l, k) => {
    const on = picked === k || (picked < 0 && k === 2);
    l.boxes.forEach((b) => b.el.sil.classList.toggle('hi', on));
  });
  const draw = (l) => {
    const z = l.z.x;
    if (z === l.drawn) return;
    l.drawn = z;
    put(l.plate.el, prism(P, front, l.plate.ring, l.plate.inner, z - TH, z));
    l.boxes.forEach((b) => put(b.el, prism(P, front, b.ring, b.inner, z, z + b.h)));
  };

  const loop = register(stage, (dt) => {
    let moving = false;
    layers.forEach((l) => { if (stepS(l.z, dt)) moving = true; draw(l); });
    return moving;
  });
  layers.forEach(draw); paint();

  const rows = [0, 1, 2].map((k) => P(EXT / 2, EXT / 2, k * REST)[1]); // resting heights, which never move
  const set = (k, gap) => {
    layers.forEach((l, i) => { l.z.t = i * gap; });
    if (k !== picked) { picked = k; paint(); caption.textContent = k < 0 ? REST_TEXT : TEXT[k]; }
    loop.wake();
  };
  const move = ([x, y]) => set(rows.reduce((best, r, k) => (Math.abs(y - r) < Math.abs(y - rows[best]) ? k : best), 0), lerp(REST, 50, clamp(x / 400, 0, 1)));
  pointer(stage, { move, down: move, leave: () => set(-1, REST) });
})();

/* Picture viewer: every picture of a project, in one dialog. Without scripts the links open the image. */
(() => {
  const box = document.getElementById('viewer');
  if (!box || !box.showModal) return;
  const img = box.querySelector('img'), text = box.querySelector('p'), steps = box.querySelectorAll('[data-step]');
  let set = [], at = 0;
  const show = (i) => {
    at = (i + set.length) % set.length;
    const a = set[at];
    img.src = a.href;
    img.alt = `${a.dataset.group}: ${a.dataset.caption}`;
    text.textContent = set.length > 1 ? `${a.dataset.caption} (${at + 1} of ${set.length})` : a.dataset.caption;
    steps.forEach((b) => { b.hidden = set.length < 2; });
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-group]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    set = [...document.querySelectorAll('a[data-group]')].filter((x) => x.dataset.group === a.dataset.group);
    show(set.indexOf(a));
    box.showModal();
  });
  steps.forEach((b) => b.addEventListener('click', () => show(at + Number(b.dataset.step))));
  box.querySelector('[data-close]').addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  box.addEventListener('keydown', (e) => {
    if (set.length > 1 && e.key === 'ArrowLeft') show(at - 1);
    if (set.length > 1 && e.key === 'ArrowRight') show(at + 1);
  });
})();
