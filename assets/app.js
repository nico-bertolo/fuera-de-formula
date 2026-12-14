(() => {
  const d = document;
  d.documentElement.classList.add('js');

  // Aparición suave al hacer scroll
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  d.querySelectorAll('.rv').forEach(el => io.observe(el));

  // Sombra en la nav al bajar
  const nav = d.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Cambio claro/oscuro manteniendo la posición
  const y = new URLSearchParams(location.search).get('y');
  if (y) { history.replaceState(null, '', location.pathname); addEventListener('load', () => scrollTo(0, +y)); }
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
