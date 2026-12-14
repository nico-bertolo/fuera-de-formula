(() => {
  const d = document, root = d.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = d) => c.querySelector(s), $$ = (s, c = d) => [...c.querySelectorAll(s)];

  // Mantener la posición al cambiar entre versión clara/oscura
  const y0 = new URLSearchParams(location.search).get('y');
  if (y0) { history.replaceState(null, '', location.pathname); addEventListener('load', () => scrollTo({ top: +y0, behavior: 'instant' })); }
  $$('.theme').forEach(a => a.addEventListener('click', e => { e.preventDefault(); location.href = a.getAttribute('href') + '?y=' + Math.round(scrollY); }));

  // Reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .12 });
  $$('.reveal, .out').forEach(el => io.observe(el));

  // Scrub: palabras que se encienden con el scroll
  const scrubs = $$('[data-scrub]').map(el => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="sw">${w}</span>`).join(' ');
    return { el, ws: $$('.sw', el) };
  });

  // Contadores
  const fmt = n => n.toLocaleString('es-ES');
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, plain = 'plain' in el.dataset, from = plain ? to - 12 : 0, t0 = performance.now(), dur = 1600;
    if (reduce) return;
    const tick = t => { const k = Math.min(1, (t - t0) / dur), v = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 4))); el.textContent = plain ? v : fmt(v); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => cio.observe(el));

  // Scroll loop: progreso, nav, parallax, scrub, sticky CTA, servicios apilados
  const nav = $('.nav'), bar = $('.progress'), sticky = $('.sticky-cta'), hero = $('.hero'), contact = $('#contacto');
  const par = $$('[data-parallax]'), svcs = $$('.svc');
  let lastY = scrollY, ticking = false, contactVisible = false;
  new IntersectionObserver(es => es.forEach(e => contactVisible = e.isIntersecting), { threshold: .05 }).observe(contact);

  function frame() {
    ticking = false;
    const y = scrollY, vh = innerHeight, max = root.scrollHeight - vh;
    bar.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
    nav.classList.toggle('scrolled', y > 20);
    nav.classList.toggle('hide', y > lastY && y > vh * .9 && !contactVisible);
    lastY = y;

    if (!reduce) for (const el of par) {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      el.style.transform = `translate3d(0,${(-r.top * +el.dataset.parallax).toFixed(1)}px,0)`;
    }

    for (const s of scrubs) {
      const r = s.el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .35)));
      const n = Math.round(p * s.ws.length);
      s.ws.forEach((w, i) => w.classList.toggle('on', i < n));
    }

    // Tarjetas apiladas: las de debajo se reducen ligeramente
    if (!reduce) svcs.forEach((c, i) => {
      const next = svcs[i + 1]; if (!next) { c.style.transform = ''; return; }
      const a = c.getBoundingClientRect(), b = next.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, 1 - (b.top - a.top) / a.height));
      c.style.transform = `scale(${(1 - k * .05).toFixed(4)})`;
      c.style.opacity = (1 - k * .35).toFixed(3);
    });

    if (sticky) sticky.classList.toggle('on', y > hero.offsetHeight * .7 && !contactVisible);
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  frame();

  // Formulario
  const f = $('#lead');
  if (f) f.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    $$('[required]', f).forEach(i => { const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.classList.toggle('err', bad); if (bad) ok = false; });
    if (!ok) { $('.err', f).focus(); return; }
    // TODO: conectar a endpoint real (Formspree / webhook / email). De momento solo muestra la confirmación.
    f.classList.add('sent');
  });
  $$('input, textarea', f || d).forEach(i => i.addEventListener('input', () => i.classList.remove('err')));
})();
