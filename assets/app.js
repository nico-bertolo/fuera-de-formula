(() => {
  const d = document;

  // La cortinilla se retira del DOM al terminar
  const c = d.querySelector('.curtain');
  if (c) c.addEventListener('animationend', e => { if (e.animationName === 'lift') c.remove(); });

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Titulares de sección palabra a palabra
  d.querySelectorAll('.h2').forEach(h => {
    h.innerHTML = h.textContent.trim().split(/\s+/).map((w, i) => `<span class="w" style="--i:${i}">${w}</span>`).join(' ');
  });
  // Listas: cada punto entra con un pequeño retardo
  d.querySelectorAll('.bul, .ol').forEach(l => [...l.children].forEach((li, i) => li.style.setProperty('--i', i)));

  // Entradas al hacer scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  d.querySelectorAll('.letter p:not(.scrub), .h2, .bul, .ol, .cta-in, .form, .grid, .nots, .bento, .box.pic').forEach(el => io.observe(el));

  // Cifras que cuentan hasta su valor
  const fmt = n => n.toLocaleString('es-ES');
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, plain = 'plain' in el.dataset, from = plain ? to - 14 : 0, t0 = performance.now(), dur = 1800;
    if (reduce) return;
    const step = t => { const k = Math.min(1, (t - t0) / dur), v = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 4))); el.textContent = plain ? v : fmt(v); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  d.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

  // Frases clave: el texto se va encendiendo con el scroll
  const scrubs = [...d.querySelectorAll('.scrub')].map(el => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="sw">${w}</span>`).join(' ');
    return { el, ws: [...el.querySelectorAll('.sw')] };
  });
  const cards = [...d.querySelectorAll('.scard')];
  let tick = false;
  const paint = () => {
    tick = false;
    const vh = innerHeight;
    for (const { el, ws } of scrubs) {
      const r = el.getBoundingClientRect();
      const p = reduce ? 1 : Math.min(1, Math.max(0, (vh * .88 - r.top) / (vh * .42)));
      const n = Math.round(p * ws.length);
      ws.forEach((w, i) => w.classList.toggle('on', i < n));
    }
    // Tarjetas apiladas: la de debajo se encoge un poco al taparla la siguiente
    if (!reduce) cards.forEach((c, i) => {
      const nx = cards[i + 1]; if (!nx) return;
      const a = c.getBoundingClientRect(), b = nx.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, 1 - (b.top - a.top) / a.height));
      c.style.transform = `scale(${(1 - k * .05).toFixed(4)})`;
      c.style.filter = k > .02 ? `brightness(${(1 - k * .06).toFixed(3)})` : '';
    });
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(paint); } }, { passive: true });
  addEventListener('resize', paint); paint();

  // Nav con fondo al bajar
  const nav = d.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Formulario (pendiente de conectar a un endpoint real)
  const form = d.getElementById('lead');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    let first = null;
    form.querySelectorAll('[required]').forEach(i => {
      const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value));
      i.classList.toggle('err', bad); if (bad && !first) first = i;
    });
    if (first) return first.focus();
    form.classList.add('sent');
  });
  form.addEventListener('input', e => e.target.classList.remove('err'));
})();
