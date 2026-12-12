/* Home intro: make sure the name shows even if the animation is paused. */
if (document.body.classList.contains('home')) {
  const done = () => document.body.classList.add('intro-done');
  setTimeout(done, 3500);
  addEventListener('scroll', done, { once: true, passive: true });
}

/* Scroll reveal and the picture viewer. The pages work without this script. */
(() => {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach((e) => e.classList.add('seen')); return; }
  const io = new IntersectionObserver((list) => list.forEach((x) => {
    if (x.isIntersecting) { x.target.classList.add('seen'); io.unobserve(x.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  items.forEach((e) => io.observe(e));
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
