// トップの雪。見えていない間と「動きを減らす」設定では動かさない
(() => {
  const hero = document.querySelector('.winter .hero');
  if (!hero || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.createElement('canvas'), c = cv.getContext('2d');
  cv.className = 'hero-snow';
  cv.setAttribute('aria-hidden', 'true');
  hero.prepend(cv);
  let w, h, flakes = [], raf = 0, last = 0;
  const flake = () => { const r = 0.8 + Math.random() ** 2 * 2.4; return { x: Math.random() * w, y: Math.random() * h, r, v: 9 + r * 11, p: Math.random() * 6.3, a: 0.35 + Math.random() * 0.5 }; };
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    cv.width = w * d; cv.height = h * d; c.setTransform(d, 0, 0, d, 0, 0);
    flakes = Array.from({ length: Math.min(90, Math.round(w / 13)) }, flake);
  };
  const draw = t => {
    const dt = Math.min((t - last) / 1000, 0.05); last = t;
    c.clearRect(0, 0, w, h); c.fillStyle = '#fff';
    for (const f of flakes) {
      f.y += f.v * dt; f.p += dt * 0.7; f.x += Math.sin(f.p) * 9 * dt;
      if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
      c.globalAlpha = f.a; c.beginPath(); c.arc(f.x, f.y, f.r, 0, 6.3); c.fill();
    }
    raf = requestAnimationFrame(draw);
  };
  size();
  let pw = w;
  addEventListener('resize', () => { if (hero.clientWidth !== pw) { size(); pw = w; } });
  new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(draw); } }).observe(hero);
})();
