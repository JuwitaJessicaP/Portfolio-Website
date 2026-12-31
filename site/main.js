(() => {
  const $ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const first = document.querySelector('.first'), name = first.querySelector('h1'), top = document.querySelector('.top');

  // rows that open
  $('.row button').forEach(b => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', on);
    document.getElementById(b.getAttribute('aria-controls')).classList.toggle('open', on);
  }));

  // links inside the page glide there and leave the address clean
  $('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const to = document.querySelector(a.hash); if (!to) return;
    e.preventDefault(); to.scrollIntoView(); to.tabIndex = -1; to.focus({ preventScroll: true });
  }));

  // copy her address
  const copy = document.querySelector('.copy');
  if (navigator.clipboard) {
    copy.hidden = false; copy.setAttribute('aria-live', 'polite');
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText('jessica.fiona2004@gmail.com'); copy.textContent = 'Copied'; } catch { copy.textContent = 'Could not copy'; }
      setTimeout(() => copy.textContent = 'Copy email', 2200);
    });
  }

  // things appear once, when they come into view
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  $('.title,.frame,[data-r],.list').forEach(e => io.observe(e));

  // menu marks where you are
  const links = $('.top a');
  const nav = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.hash === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }), { rootMargin: '-45% 0px -54% 0px' });
  $('#home,#about,#experience').forEach(e => nav.observe(e));

  // the Cateroute clip plays only while it is on screen
  const clip = document.querySelector('video');
  if (!still) new IntersectionObserver(([e]) => e.isIntersecting ? clip.play().catch(() => {}) : clip.pause(), { threshold: .3 }).observe(clip);

  const bar = () => top.classList.toggle('on', scrollY > innerHeight - 70);
  addEventListener('scroll', bar, { passive: true }); addEventListener('resize', bar); bar();
  if (still) return;

  // her words come into focus as you read
  const say = document.querySelector('.words'), words = say.textContent.split(' ').map(w => { const s = document.createElement('span'); s.textContent = w; return s; });
  say.replaceChildren(...words.flatMap(w => [w, ' ']));

  const drift = $('.frame[data-p]').map(e => [e, +e.dataset.p]), band = document.querySelector('.band'), bandImg = band.querySelector('img');
  let tx = 0, ty = 0, x = 0, y = 0, sy = scrollY, last = 0, seen = -1;
  addEventListener('pointermove', e => { if (e.pointerType !== 'touch') { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
  function tick(t) {
    const dt = Math.min(50, t - last || 16), k = 1 - Math.exp(-dt / 420), vh = innerHeight; last = t;
    sy += (scrollY - sy) * (1 - Math.exp(-dt / 70));
    if (sy < vh) {
      // her name drifts, follows the pointer, and sinks behind her as you scroll
      const w = first.offsetWidth; x += (tx - x) * k; y += (ty - y) * k;
      name.style.setProperty('--lx', ((Math.sin(t / 5200) * .003 - x * .006) * w).toFixed(2));
      name.style.setProperty('--ly', (y * .004 * w + sy * .42).toFixed(2));
    }
    if (Math.abs(sy - seen) > .1) {
      seen = sy;
      const reads = [say, band, ...drift.map(d => d[0])].map(e => e.getBoundingClientRect());
      const r = reads[0], p = (vh * .86 - r.top) / (r.height + vh * .3) * words.length;
      if (r.top < vh * 1.2 && r.bottom > -vh) words.forEach((w, i) => w.style.setProperty('--o', Math.max(.24, Math.min(1, p - i)).toFixed(2)));
      if (reads[1].top < vh && reads[1].bottom > 0) bandImg.style.setProperty('--py', (-(reads[1].top + reads[1].height / 2 - vh / 2) / (vh + reads[1].height) * reads[1].height * .13).toFixed(1));
      drift.forEach(([e, f], i) => { const b = reads[i + 2]; if (b.top < vh + 200 && b.bottom > -200) e.style.setProperty('--py', ((b.top - (+e.style.getPropertyValue('--py') || 0) + b.height / 2 - vh / 2) * f).toFixed(1)); });
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
