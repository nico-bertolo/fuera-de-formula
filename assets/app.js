(() => {
  const d = document;

  // La cortinilla se retira del DOM al terminar
  const c = d.querySelector('.curtain');
  if (c) c.addEventListener('animationend', e => { if (e.animationName === 'lift') c.remove(); });

  // Nav con fondo al bajar
  const nav = d.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Cambio claro/oscuro manteniendo la posición (sin repetir la cortinilla)
  const q = new URLSearchParams(location.search).get('y');
  if (q) { history.replaceState(null, '', location.pathname); addEventListener('load', () => scrollTo(0, +q)); }
  d.querySelector('.theme')?.addEventListener('click', e => {
    e.preventDefault(); location.href = e.currentTarget.getAttribute('href') + '?y=' + Math.round(scrollY);
  });

  // Selector de tipografías: marca la activa
  const f = d.documentElement.dataset.font || 'bricolage';
  d.querySelectorAll('.picker a').forEach(a => a.classList.toggle('on', a.dataset.f === f));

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
