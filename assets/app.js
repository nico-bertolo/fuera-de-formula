(() => {
  const d = document;

  // Titulares: palabra a palabra con máscara
  const split = el => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w, i) => `<span class="wd"><span style="--i:${i}">${w}</span></span>`).join(' ');
    el.classList.add('ok');
  };
  const h1 = d.querySelector('.ld-split');
  if (h1) { split(h1); requestAnimationFrame(() => setTimeout(() => h1.classList.add('go'), 380)); }
  d.querySelectorAll('.split').forEach(split);

  // Aparición al hacer scroll
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add(e.target.classList.contains('split') ? 'go' : 'in');
    io.unobserve(e.target);
  }), { rootMargin: '0px 0px -12% 0px' });
  d.querySelectorAll('.rv, .split').forEach(el => io.observe(el));

  // Nav + parallax del horizonte
  const nav = d.querySelector('.nav'), sky = d.querySelector('.sky');
  let tick = false;
  const frame = () => {
    tick = false;
    const y = scrollY;
    nav.classList.toggle('scrolled', y > 20);
    if (sky && y < innerHeight * 1.2) sky.style.transform = `translate3d(0,${(y * .35).toFixed(1)}px,0)`;
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(frame); } }, { passive: true });
  frame();

  // Cambio claro/oscuro manteniendo la posición
  const q = new URLSearchParams(location.search).get('y');
  if (q) { history.replaceState(null, '', location.pathname); addEventListener('load', () => scrollTo(0, +q)); }
  d.querySelector('.theme')?.addEventListener('click', e => {
    e.preventDefault(); location.href = e.currentTarget.getAttribute('href') + '?y=' + Math.round(scrollY);
  });

  // Formulario (pendiente de conectar a un endpoint real)
  const f = d.getElementById('lead');
  if (!f) return;
  f.addEventListener('submit', e => {
    e.preventDefault();
    let first = null;
    f.querySelectorAll('[required]').forEach(i => {
      const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value));
      i.classList.toggle('err', bad); if (bad && !first) first = i;
    });
    if (first) return first.focus();
    f.classList.add('sent');
  });
  f.addEventListener('input', e => e.target.classList.remove('err'));
})();
