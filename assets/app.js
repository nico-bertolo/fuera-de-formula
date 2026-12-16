(() => {
  const d = document;

  // La cortinilla se retira del DOM al terminar
  const c = d.querySelector('.curtain');
  if (c) c.addEventListener('animationend', e => { if (e.animationName === 'lift') c.remove(); });

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scroll suave (Lenis): hace que lo fijo, el parallax y los apilados se muevan con fluidez
  if (window.Lenis && !reduce) {
    const lenis = new Lenis({ lerp: .085, smoothWheel: true, wheelMultiplier: .95 });
    const loop = t => { lenis.raf(t); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
    d.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const t = d.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -90, duration: 1.4 }); }
    }));
  }

  // Titulares de sección palabra a palabra
  d.querySelectorAll('.h2').forEach(h => {
    h.innerHTML = h.textContent.trim().split(/\s+/).map((w, i) => `<span class="w" style="--i:${i}">${w}</span>`).join(' ');
  });
  // Listas: cada punto entra con un pequeño retardo
  d.querySelectorAll('.bul, .ol').forEach(l => [...l.children].forEach((li, i) => li.style.setProperty('--i', i)));

  // Entradas al hacer scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  d.querySelectorAll('.letter p:not(.scrub), .h2, .bul, .ol, .cta-in, .form, .grid, .nots, .bento, .box.pic, .tall-pic').forEach(el => io.observe(el));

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
  const stacks = [...d.querySelectorAll('.stack, .stackset')].map(c => [...c.children]);
  const scaleWrap = d.querySelector('.scale-wrap'), scaleImg = scaleWrap && scaleWrap.querySelector('img');
  const hs = d.querySelector('.hscroll'), hsTrack = hs && hs.querySelector('.hs-track'), hsBar = hs && hs.querySelector('.hs-bar');
  const pars = [...d.querySelectorAll('[data-par]')];
  const mob = matchMedia('(max-width: 640px)');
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
    // Tarjetas apiladas: la de debajo se encoge y oscurece un poco al taparla la siguiente
    if (!reduce) for (const cards of stacks) cards.forEach((c, i) => {
      const nx = cards[i + 1]; if (!nx) return;
      const a = c.getBoundingClientRect(), b = nx.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, 1 - (b.top - a.top) / a.height));
      const rot = getComputedStyle(c).getPropertyValue('--r') || '0deg';
      c.style.transform = `rotate(${rot}) scale(${(1 - k * .06).toFixed(4)})`;
      c.style.filter = k > .02 ? `brightness(${(1 - k * .12).toFixed(3)})` : '';
    });
    // Foto de la cabecera: se abre hasta ocupar la pantalla
    if (scaleImg) {
      const r = scaleWrap.getBoundingClientRect();
      const k = reduce ? 1 : Math.min(1, Math.max(0, -r.top / (r.height - vh)));
      const e = 1 - Math.pow(1 - k, 2);
      const cx = (mob.matches ? 6 : 22) * (1 - e), ci = (mob.matches ? 10 : 12) * (1 - e), cr = 36 * (1 - e);
      const fig = scaleImg.parentElement;
      fig.style.setProperty('--cx', cx + '%'); fig.style.setProperty('--ci', ci + '%'); fig.style.setProperty('--cr', cr + 'px');
      fig.style.setProperty('--co', Math.min(1, Math.max(0, (k - .45) / .35)).toFixed(3));
      scaleImg.style.transform = `scale(${(1.15 - e * .15).toFixed(4)})`;
    }
    // Servicios: el carril avanza en horizontal mientras bajas
    if (hs) {
      const r = hs.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
      const max = hsTrack.scrollWidth - innerWidth;
      hsTrack.style.transform = `translate3d(${(-max * k).toFixed(1)}px,0,0)`;
      hsBar.style.setProperty('--hp', k.toFixed(4));
    }
    // Parallax en las fotos
    if (!reduce) for (const im of pars) {
      const r = im.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) continue;
      const f = parseFloat(im.dataset.par) || .1;
      const c = (r.top + r.height / 2 - vh / 2) / vh;
      im.style.transform = `translate3d(0,${(c * -f * 100).toFixed(2)}%,0) scale(1.08)`;
    }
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
