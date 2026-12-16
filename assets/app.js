(() => {
  const d = document;

  // La cortinilla se retira del DOM al terminar
  const c = d.querySelector('.curtain');
  if (c) c.addEventListener('animationend', e => { if (e.animationName === 'lift') c.remove(); });

  // Secciones: aparecen con desenfoque al llegar
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  d.querySelectorAll('.sec').forEach(s => io.observe(s));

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
