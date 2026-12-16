// Fuera de Fórmula — carta de ventas. Clara en /, oscura en /oscura
import fs from 'node:fs';
import path from 'node:path';

const OUT = process.argv[2] || '/home/claude/fdf';
const F = 'M70 0 H380 L312 110 H152 L118 165 L146 220 H246 L178 330 H0 L58 236 L0 110 Z';
const mark = (c = 'mark') => `<svg class="${c}" viewBox="-8 -8 396 346" aria-hidden="true"><path d="${F}" fill="currentColor" stroke="currentColor" stroke-width="8" stroke-linejoin="round"/></svg>`;
const arrow = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const cta = (t = 'Vamos a ver qué está pasando', href = '#contacto') => `<a class="btn" href="${href}"><span>${t}</span>${arrow}</a>`;

// helpers de carta
const h2 = (t, cls = '') => `<h2 class="h2 ${cls}">${t}</h2>`;
const p = (t, cls = '') => `<p class="${cls}">${t}</p>`;
const ul = (items) => `<ul class="bul">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
const quote = (t) => `<p class="strong scrub">${t}</p>`;

// Clientes (datos sacados de las capturas de sus perfiles)
const CLIENTS = [
  ['amaya', 'relajateyeduca', 'Amaya de Miguel', '200 mil', 'Crianza respetuosa'],
  ['richard-g', 'richard_gracia', 'Richard Gracia', '657 mil', 'Finanzas e inversión'],
  ['sara-traver', 'saratraver_', 'Sara Traver', '88,3 mil', 'Sueño y crianza'],
  ['fede-nomad', 'fede_nomad', 'Fede Nomad', '39,9 mil', 'Inversión inmobiliaria'],
  ['laura-espejo', 'rubiayenfermera', 'Laura Espejo', '23,5 mil', 'Contenido para sanitarias'],
  ['bea-merino', 'beatrizmerinoestilista', 'Beatriz Merino', '20,3 mil', 'Salón de autor'],
  ['paula-k', 'paula.kalbermatten', 'Paula Kalbermatten', '15,5 mil', 'Nutrición y microbiota'],
];
const tick = `<svg class="vf" viewBox="0 0 24 24" aria-label="Verificado"><path fill="#1f8fff" d="M12 1.5l2.4 1.8 3-.2 1 2.8 2.6 1.6-.7 2.9 1.2 2.7-2.2 2 .1 3-2.9.8-1.5 2.6-2.9-.7L12 22.5l-2.4-1.8-2.9.7-1.5-2.6-2.9-.8.1-3-2.2-2 1.2-2.7-.7-2.9 2.6-1.6 1-2.8 3 .2z"/><path d="M8 12.2l2.6 2.6L16.2 9" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const clientItem = ([img, user, name, fol, niche]) => `<div class="cl"><img src="/assets/clientes/${img}.webp" alt="${name}" width="40" height="40" loading="lazy"><div><p class="cl-u">@${user}${tick}</p><p class="cl-s">${fol} seguidores · ${niche}</p></div></div>`;
const marquee = (label, rev = false) => `
<div class="mq-block${rev ? ' rev' : ''}">
  <p class="mq-label">${label}</p>
  <div class="mq" aria-label="${label}"><div class="mq-track">${[...CLIENTS, ...CLIENTS].map(clientItem).join('')}</div></div>
</div>`;
// Tarjetas apilables
const stack = (items) => `<div class="stack">${items.map((t, i) => {
  const m = t.match(/^<b>(.*?):<\/b>\s*(.*)$/);
  return `<article class="scard" style="--i:${i}"><span class="sc-n">${String(i + 1).padStart(2, '0')}</span><h3>${m[1]}</h3><p>${m[2].charAt(0).toUpperCase() + m[2].slice(1)}</p></article>`;
}).join('')}</div>`;

const ctaBlock = () => `<div class="rv cta-in">${cta()}</div>`;

const form = `
<form class="form" id="lead" novalidate>
  <div class="row">
    <label><span>Nombre</span><input name="nombre" autocomplete="name" required></label>
    <label><span>Email</span><input name="email" type="email" autocomplete="email" inputmode="email" required></label>
  </div>
  <label><span>Web o Instagram</span><input name="web" autocomplete="url"></label>
  <label><span>Cómo estás vendiendo, qué has probado y qué te gustaría conseguir</span><textarea name="mensaje" rows="4" required></textarea></label>
  <button class="btn btn-block" type="submit"><span>Vamos a ver qué está pasando</span>${arrow}</button>
  <div class="form-ok" role="status" aria-live="polite">${mark('ok-mark')}<p class="ok-t">Recibido.</p><p>Lo leo con calma y te escribo.</p></div>
</form>`;

const FONTS = 'https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..700&display=swap';

function shell({ theme, page, title, desc, hero, body }) {
  const base = theme === 'dark' ? '/oscura' : '';
  const home = base || '/';
  const other = ((theme === 'dark' ? '' : '/oscura') + (page === 'about' ? '/sobre-mi' : '')) || '/';
  return `<!DOCTYPE html>
<html lang="es" data-theme="${theme}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="${theme === 'dark' ? '#000000' : '#ffffff'}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<script>
(function(){var d=document.documentElement;d.classList.add('js');try{if(new URLSearchParams(location.search).get('y'))d.classList.add('no-intro');}catch(e){}})();
</script>
<link rel="stylesheet" href="/assets/style.css">
<script defer src="/assets/lenis.min.js"></script>
<script defer src="/assets/app.js"></script>
</head>
<body>
<header class="nav">
  <div class="nav-in">
    <a class="logo" href="${home}" aria-label="Fuera de Fórmula"><span class="badge">${mark()}</span><span>Fuera de Fórmula</span></a>
    <a class="btn btn-xs" href="#contacto"><span>Hablemos</span></a>
  </div>
</header>

<div class="curtain" aria-hidden="true"><div class="disc"></div>${mark('c-mark')}</div>
<section class="hero">
  <div class="hero-in">
    ${hero}
  </div>
</section>
${marquee('Algunas de las personas con las que he trabajado')}

<main class="letter">
${body}
</main>

<footer class="foot">
  <div class="foot-in">
    <a class="logo" href="${home}"><span class="badge">${mark()}</span><span>Fuera de Fórmula</span></a>
    <p>Dirección estratégica y ejecución comercial.</p>
    <nav><a href="${home}">Inicio</a><a href="${base}/sobre-mi">Sobre mí</a><a href="#contacto">Contacto</a></nav>
    <small>© 2026 Fuera de Fórmula</small>
  </div>
</footer>
</body>
</html>`;
}

// ---------- HOME (copy literal de Servicio) ----------
const homeHero = `
    <p class="hero-eb ld"><span class="avs">${['richard-g','amaya','sara-traver','fede-nomad'].map(a => `<img src="/assets/clientes/${a}.webp" alt="" width="26" height="26">`).join('')}</span><span>Desde 2014 · 37 sectores · +1 M€ generados en un lanzamiento</span></p>
    <h1 class="h1 ld" style="--d:1">Si haces el mismo marketing que todo el mundo, ¿por qué vas a tener mejores resultados?</h1>
    <p class="sub ld" style="--d:2">Tu negocio no necesita hacer más marketing. Necesita hacerlo de otra manera.</p>
    <div class="ld" style="--d:3">${cta()}</div>`;

const ico = {
  cal: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15.5" rx="3.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  chat: '<svg viewBox="0 0 24 24"><path d="M4.5 19V7.5a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H8z"/><path d="M9 9.5h6M9 12.5h4"/></svg>',
  board: '<svg viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="17" height="15" rx="3.5"/><path d="M9.2 4.5v15M14.8 4.5v15"/></svg>',
  bolt: '<svg viewBox="0 0 24 24"><path d="M13 2.5 4.5 14h6.5l-1 7.5L18.5 10H12z"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7 7 17"/></svg>',
};
const band = (text, dark = false, after = '') => `
<section class="band bleed${dark ? ' dark' : ''}">
  <div class="band-in">
    <p class="scrub band-t">${text}</p>
    ${after}
  </div>
</section>`;
const pic = (name, alt, cls = '') => `<figure class="box pic ${cls}"><img src="/assets/img/${name}.webp" alt="${alt}" loading="lazy" decoding="async" data-par></figure>`;
const PAINS = [
  'Tus lanzamientos ya no son tan rentables como antes.',
  'Cada vez necesitas más esfuerzo o inversión para conseguir resultados similares.',
  'Has probado VSL, embudos evergreen, webinars y otras fórmulas, pero ninguna termina de funcionar como esperabas.',
  'Has probado anuncios en Meta, captas leads, pero no consigues que suficientes se conviertan en clientes.',
  'No sabes si necesitas cambiar tu oferta, tu comunicación, la captación o directamente tu forma de vender.',
  'Tienes la sensación de estar dando vueltas, probando mil cosas y gastando tiempo y dinero sin tener claro cuál debería ser el siguiente paso.',
];
const ROT = [-1.4, 1.1, -.8, 1.3, -1.1, .9];
const SERVICES = [
  ['Estrategia comercial', 'Revisar tu oferta, tu modelo de venta y las oportunidades que quizá no estás aprovechando.'],
  ['Captación de clientes', 'Definir cómo atraer a las personas adecuadas y qué canales tienen sentido para tu negocio.'],
  ['Copywriting y comunicación', 'Trabajar tus mensajes, anuncios, páginas, emails y argumentos de venta para que comuniquen mejor el valor de lo que ofreces.'],
  ['Publicidad en Meta Ads', 'Plantear, lanzar y optimizar campañas de captación y venta.'],
  ['Embudos y automatizaciones', 'Diseñar e implementar sistemas de venta, desde VSL y páginas de venta hasta secuencias de email y automatizaciones.'],
  ['Lanzamientos', 'Definir la estrategia y coordinar la captación, la comunicación y las acciones necesarias para llevarlos a cabo.'],
  ['Contenido orgánico', 'Establecer una dirección de contenidos, planificar publicaciones y desarrollar ideas y guiones alineados con tu estrategia comercial.'],
];
const OUTCOMES = [
  ['Saber qué tienes que hacer para vender más.', 'Qué vender, a quién, cómo hacerlo y qué pasos tenemos que dar. Sin hacer cosas a lo loco porque sí ni ir saltando de una estrategia a otra.'],
  ['Dejar de invertir tiempo y dinero en acciones que no tienen sentido.', 'Identificamos qué está funcionando, qué no está dando resultados y dónde merece la pena poner el foco. Porque no necesitas seguir gastando recursos en estrategias que no responden a lo que tu negocio necesita.'],
  ['Tener una comunicación que realmente represente a tu negocio.', 'Que dejes de sonar como cualquier otro experto de tu sector y transmitas por qué alguien debería elegirte a ti. Con mensajes que reflejen lo que haces, lo que defiendes y el valor real de tu oferta.'],
  ['Dejar de depender eternamente de lo que antes funcionaba.', 'Si tus lanzamientos empiezan a perder rentabilidad o tu captación se está quedando corta, buscamos nuevas oportunidades y formas de vender. Para que tu negocio tenga una dirección clara y pueda seguir evolucionando.'],
];
const homeBody = `
<section class="sec intro">
  ${p('Fíjate: la solución no siempre es poner en marcha más campañas, más embudos o más lanzamientos.')}
  <p class="scrub big-scrub">Porque ¿y si el problema no está en hacer más cosas, sino en entender qué necesita realmente tu negocio?</p>
  ${p('Voy a meterme en tu negocio, analizar qué está pasando, detectar oportunidades que quizá estás pasando por alto y decidir contigo qué tenemos que cambiar. Después, me implico en plantear y ejecutar lo necesario para mejorar tus ventas y rentabilidad.')}
  <div class="cta-in">${cta()}</div>
</section>

<!-- Problemas: título fijo a la izquierda, mazo de tarjetas que se apila a la derecha -->
<div class="split wide">
  <div class="split-l">
    <p class="eyebrow">Ahora dime si te suena esto…</p>
    ${h2('Tu negocio vende. El problema es que cada vez cuesta más conseguir los resultados que necesitas.')}
    ${p('Seguramente ya has invertido en marketing, probado distintas estrategias y conseguido resultados. Pero últimamente tienes la sensación de que lo que antes funcionaba ya no responde igual.')}
  </div>
  <div class="deck stackset">
    ${PAINS.map((t, i) => `<div class="dcard d${i % 3}" style="--i:${i};--r:${ROT[i]}deg"><figure class="dc-pic"><img src="/assets/img/p${i + 1}.webp" alt="" loading="lazy"></figure><div class="dc-body"><span class="dc-n">0${i + 1}</span><p>${t}</p></div></div>`).join('')}
  </div>
</div>

<div class="bento wide rev">
  ${pic('datos', 'Portátil con métricas de un negocio')}
  <div class="box ink">
    ${p('Y quizá lo que más te frustra es que no sabes exactamente qué tienes que cambiar.')}
    ${p('Porque no se trata de hacer más cosas. Ni de probar otra estrategia que te recomendó Fulanito (o el gurú de turno).')}
    <p class="scrub box-big">Se trata de entender qué necesita tu negocio y dejar de tomar decisiones por inercia.</p>
  </div>
</div>

<!-- Agencia: foto fija con parallax a la izquierda, texto que corre a la derecha -->
<div class="split wide flip">
  <div class="split-l pin-pic"><figure class="tall-pic"><img src="/assets/img/plan.webp" alt="Planificando la estrategia" loading="lazy" data-par></figure></div>
  <div class="split-r">
    ${h2('No necesitas otra agencia. Necesitas a alguien que se meta en tu negocio hasta el fondo.')}
    ${p('Mira. No voy a llegar con un paquete de servicios como si fuera la carta de un restaurante. Ni a decirte que necesitas otro embudo, más publicidad o un nuevo lanzamiento.')}
    ${p('Primero quiero entender cómo funciona tu negocio, qué estás haciendo, qué está fallando y dónde hay oportunidades que no estás aprovechando.')}
    ${p('A partir de ahí, definimos qué hay que cambiar, cómo lo vamos a hacer y nos ponemos manos a la obra.')}
    ${p('Me integro en tu equipo para pensar, planificar, dirigir y ejecutar. Desde la estrategia comercial y la captación hasta el copywriting, las campañas, los embudos, los lanzamientos y todo lo que necesitemos poner en marcha.')}
  </div>
</div>

<section class="manifesto bleed">
  <div class="mf-glow" aria-hidden="true"></div>
  <div class="mf-in">
    <p class="scrub mf-quote">No se trata de hacer más cosas. Se trata de hacer las que tu negocio necesita.</p>
    <p class="mf-sub">Y no, no voy a darte siempre la razón. Si creo que estás tomando una decisión equivocada, te lo voy a decir.</p>
    <div class="mf-brand"><span class="badge big">${mark('mf-mark')}</span><div><p class="mf-name">Fuera de Fórmula</p><p class="mf-tag">Dirección estratégica y ejecución comercial</p></div></div>
    <ul class="nots">
      <li style="--i:0">No soy <s>una agencia a la que le pides unos anuncios en Meta</s>,</li>
      <li style="--i:1">ni <s>un copywriter al que le pides una secuencia de emails</s>,</li>
      <li style="--i:2">ni <s>un consultor que te entrega un documento con recomendaciones y desaparece</s>.</li>
    </ul>
    <p class="mf-p">Me incorporo a tu negocio para entenderlo, cuestionar lo que haga falta —porque sí, te haré preguntas incómodas— y decidir qué necesitamos cambiar para mejorar tus ventas y rentabilidad.</p>
    <p class="mf-p strong-w">Y después, me implico en llevarlo a la práctica.</p>
    <div class="cta-in">${cta()}</div>
  </div>
</section>

<!-- Servicios: sección anclada con desplazamiento horizontal -->
<section class="hscroll bleed" style="--n:${SERVICES.length}">
  <div class="hs-sticky">
    <div class="hs-head">
      ${h2('¿En qué puedo meterme?')}
      <p class="hs-sub">En lo que tu negocio necesite. Por ejemplo:</p>
    </div>
    <div class="hs-track">
      ${SERVICES.map(([t, d], i) => `<article class="hcard hv${i % 3}"><span class="hc-n">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}
      <article class="hcard hnote"><h3>No significa que vayamos a hacerlo todo.</h3><p>Significa que no voy a intentar “venderte” un servicio que quizá no necesitas. Primero veremos qué tiene sentido para tu negocio y después decidimos qué ponemos en marcha.</p></article>
    </div>
    <div class="hs-bar"><i></i></div>
  </div>
</section>

<div class="bento wide rev">
  ${pic('conversacion', 'Conversación cercana trabajando juntos')}
  <div class="box txt">
    ${h2('Aquí hablas conmigo. Directamente.')}
    ${p('No vas a tener que explicar tu negocio a tres personas distintas, perseguir a una agencia para saber cómo van las cosas o preguntarte cómo va la estrategia que hemos montado. Trabajas directamente conmigo.')}
  </div>
</div>
<section class="sec tight"><p class="eyebrow">¿Cómo nos organizamos?</p></section>
<div class="grid org wide">
  <div class="tile big" style="--i:0"><span class="tile-ic">${ico.cal}</span><h3>Una reunión al mes</h3><p>Revisamos cómo está avanzando el negocio, qué hemos puesto en marcha, qué resultados estamos viendo y cuáles son los siguientes hitos.</p></div>
  <div class="tile big" style="--i:1"><span class="tile-ic">${ico.chat}</span><h3>Seguimiento por WhatsApp</h3><p>Vamos hablando durante el trabajo para compartir avances, resolver dudas y coordinar lo que vaya surgiendo.</p></div>
  <div class="tile big" style="--i:2"><span class="tile-ic">${ico.board}</span><h3>Una herramienta de seguimiento compartida</h3><p>Tendrás claro dónde estamos, qué estamos trabajando y cuáles son los próximos hitos.</p></div>
</div>
<section class="sec tight">
  <div class="urgent">${ico.bolt}<p>Y si surge algo urgente, nos reunimos en ese momento. No vamos a esperar a la siguiente reunión mensual.</p></div>
  ${p('La idea es sencilla: sabes quién está llevando tu estrategia, tienes comunicación directa conmigo y puedes seguir cómo avanza el trabajo sin tener que ir detrás de nadie.')}
</section>

<div class="scale-wrap bleed"><figure class="scale-pic"><img src="/assets/img/reunion.webp" alt="Reunión de trabajo" loading="lazy"><figcaption><span>Trabajas directamente conmigo.</span> Sin tener que ir detrás de nadie.</figcaption></figure></div>

<!-- Qué cambia: título fijo, resultados apilados -->
<div class="split wide">
  <div class="split-l">
    <p class="eyebrow">¿Qué cambia cuando trabajamos juntos?</p>
    ${h2('No se trata de hacer más marketing. Ni de copiar lo que hace la competencia.')}
    ${p('Cuando me meto en tu negocio, el objetivo no es llenar tu calendario de mil tareas y acciones. Tampoco vamos a poner en marcha otro embudo porque ahora está de moda.')}
    ${p('El objetivo es que dejes de tomar decisiones a ciegas y tengas claro qué hacer para mejorar tus ventas.', 'strong')}
    <p class="eyebrow">¿Y qué conseguimos con ello?</p>
  </div>
  <div class="ostack stackset">
    ${OUTCOMES.map(([t, d], i) => `<div class="ocard o${i % 2}" style="--i:${i}"><span class="tile-n">${i + 1}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}
  </div>
</div>

<section class="stats bleed">
  <div class="stats-in">
    <div class="st"><b data-count="2014" data-plain>2014</b><span>Empecé en publicidad digital, cuando solo Hawkers se anunciaba en Meta</span></div>
    <div class="st"><b><span data-count="37">37</span></b><span>Sectores diferentes</span></div>
    <div class="st"><b><span data-count="70000">70.000</span> €</b><span>Invertidos en publicidad en 15 días</span></div>
    <div class="st"><b><span data-count="1">1</span> M€</b><span>Facturados después</span></div>
  </div>
</section>

<!-- Quién: foto fija a la izquierda, texto a la derecha -->
<div class="split wide flip">
  <div class="split-l pin-pic"><figure class="tall-pic"><img src="/assets/img/presentacion.webp" alt="Presentando una estrategia a un equipo" loading="lazy" data-par></figure></div>
  <div class="split-r">
    ${h2('Mira, yo no aprendí marketing con un cursito de 300 euros.')}
    ${p('(Aunque estudié Empresariales, y tengo un Máster en Dirección de Marketing y un MBA jajaj).')}
    ${p('Empecé en 2014, cuando los únicos que hacían publi en Meta eran Hawkers. Desde entonces he trabajado en 37 sectores diferentes, colaborado con agencias y participado en proyectos y lanzamientos de gran envergadura.')}
    ${p('Sé lo que es invertir 70.000 euros en publicidad en 15 días para luego facturar 1 millón de euros. Y no te digo esto para fardar.')}
    ${p('El motivo es otro:', 'strong')}
  </div>
</div>
<section class="truth bleed">
  <div class="truth-in">
    <h2 class="h2 truth-t">No hay dos negocios que necesiten exactamente lo mismo.</h2>
    <p>Por eso no voy a hacer un copia y pega de la estrategia de un cliente al que le ha ido bien, ni a recomendarte la última estrategia que enseñan los gurús americanos.</p>
    <p class="truth-s">Primero entiendo tu negocio. Luego decidimos qué vamos a hacer.</p>
  </div>
</section>

${marquee('Más de un millón de seguidores entre todos ellos', true)}
<section class="contact-box wide" id="contacto">
  <div class="cb-l">
    ${h2('Antes de probar otra estrategia, vamos a ver lo que pasa…')}
    ${p('Cuéntame cómo estás vendiendo, qué has probado y qué te gustaría conseguir.')}
    ${p('Quiero conocer tu negocio, entender dónde estás ahora y ver qué sentido tendría hacer a partir de aquí.')}
    ${p('Si veo que puedo ayudarte, te contaré cómo trabajaría contigo. Y si no encajamos, también te lo diré. No tiene sentido que trabajemos juntos porque sí.')}
  </div>
  <div class="cb-r">${form}</div>
</section>`;

// ---------- SOBRE MÍ (copy literal) ----------
const aboutHero = `
    <h1 class="h1 ld">Detrás de Fuera de Fórmula hay alguien que no se conforma con hacer lo de siempre.</h1>
    <div class="ld" style="--d:3">${cta()}</div>`;

const aboutBody = `
<section class="sec">
  ${p('Mira, podría contarte que soy un apasionado del marketing, que me encanta ayudar a los negocios a crecer, y que es una vocación que tengo desde niño que leí blablabla.')}
  ${p('No me gustan esas cursiladas, ni vengo a “venderte la moto”. Seguro que todo eso lo has leído ya en otras veinte webs.')}
  ${p('Pero prefiero contarte algo más interesante.', 'strong')}
  ${p('Lo que sí me gusta es meterme en los negocios. Destriparlos. Entender cómo funcionan, qué hacen para captar clientes y cuestionar lo que no tiene sentido. Con todo eso puedo detectar oportunidades de negocio que quizá nadie te ha contado…')}
  ${p('Porque una cosa es hacer marketing y otra muy distinta es saber qué necesita un negocio para vender más y mejor. Sin perder tu esencia. Lo que quieres comunicar (sin sonar a vendedor de crecepelo).')}
  ${quote('Ahí es donde empieza mi trabajo.')}
</section>

<section class="sec">
  <p class="strong">Since 2014</p>
  ${h2('Cuando empecé en publicidad digital, nadie vendía cursos ni mentorías.')}
  ${p('Y Meta era una plataforma que daba miedo. Literal. Solo Hawkers se atrevía a anunciarse por allí…')}
  ${p('Desde entonces he trabajado en 37 sectores diferentes, gestionando cuentas de PYMES y alguna multinacional. Y también para algún referente que seguro conoces.')}
  ${p('Sé lo que es invertir 70.000 euros en 15 días, y ayudar a facturar un millón de euros.')}
  ${p('También tengo carrera y dos másteres. Aunque, sinceramente, buena parte de lo que más me ha enseñado ha sido trabajar con negocios reales, enfrentarme a problemas diferentes y comprobar qué funciona y qué no.')}
  ${p('Porque puedes conocer todas las herramientas, estrategias y fórmulas del mercado, pero si no sabes cuándo tiene sentido utilizarlas, no sirven de mucho.', 'strong')}
</section>

<section class="sec">
  ${h2('¿Qué he aprendido después de tantos años?')}
  ${ul([
    'Que no hay dos negocios que necesiten exactamente lo mismo.',
    'Que una estrategia que funciona de maravilla para un cliente puede ser un desastre para otro.',
    'Que no siempre necesitas más publicidad. A veces necesitas revisar tu oferta, cambiar tu comunicación, mejorar la conversión o dejar de insistir en algo que ya no funciona.',
    'Y que el marketing no puede ir por un lado y los números del negocio por otro.',
  ])}
  ${p('Puedes conseguir miles de leads, hacer un lanzamiento espectacular o aumentar la facturación y, aun así, tener un negocio que no es tan rentable como debería.')}
  ${p('Por eso me gusta mirar más allá de las campañas y los embudos.')}
  ${quote('Quiero entender el negocio completo.')}
</section>

<section class="sec">
  ${h2('No estoy aquí para darte siempre la razón.')}
  ${p('Si trabajamos juntos, voy a hacerte preguntas. Algunas serán incómodas.')}
  ${p('Voy a cuestionar decisiones, señalar cosas que quizá no estás viendo y decirte cuando creo que estás poniendo el foco donde no toca.')}
  ${p('No porque tenga la verdad absoluta, sino porque mi trabajo no consiste en darte la razón para que estés contento conmigo.')}
  ${p('Consiste en ayudarte a tomar mejores decisiones para tu negocio. Y después, implicarme en llevarlas a la práctica.', 'strong')}
  ${p('No quiero ser otro proveedor al que tienes que perseguir para saber cómo van las cosas. Trabajarás directamente conmigo, tendrás comunicación por WhatsApp y sabrás qué estamos haciendo y cuáles son los siguientes pasos.')}
</section>

<section class="sec brand-sec">
  <h2 class="h2">Por eso existe Fuera de Fórmula.</h2>
  ${p('Porque estoy convencido de que muchos negocios no necesitan otra agencia, otro proveedor o una nueva estrategia sacada de una plantilla.')}
  ${p('Necesitan a alguien que entienda su negocio, tenga criterio para decidir qué hacer y se implique en ejecutarlo.')}
  ${quote('Eso es lo que hago.')}
  ${p('No tengo una fórmula que vaya a funcionar para todo el mundo. Y tampoco quiero tenerla.')}
  ${p('Prefiero entender tu negocio y encontrar lo que tiene sentido para ti.', 'strong')}
</section>

<section class="sec contact" id="contacto">
  ${h2('¿Vemos qué está pasando en tu negocio?')}
  ${p('Si has llegado hasta aquí, quizá sea el momento de dejar de probar cosas por probar.')}
  ${p('Cuéntame cómo estás vendiendo, qué has probado y qué te gustaría conseguir. Quiero entender tu negocio antes de decirte qué haría yo.')}
  ${form}
</section>`;

const pages = [
  { page: 'home', file: 'index.html', title: 'Fuera de Fórmula · Estrategia y ejecución comercial', desc: 'Tu negocio no necesita hacer más marketing. Necesita hacerlo de otra manera.', hero: homeHero, body: homeBody },
  { page: 'about', file: 'sobre-mi.html', title: 'Sobre mí · Fuera de Fórmula', desc: 'Detrás de Fuera de Fórmula hay alguien que no se conforma con hacer lo de siempre.', hero: aboutHero, body: aboutBody },
];
for (const theme of ['light', 'dark']) for (const pg of pages) {
  const dir = theme === 'dark' ? path.join(OUT, 'oscura') : OUT;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, pg.file), shell({ theme, ...pg }));
}
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'assets/favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -60 500 450"><rect x="-60" y="-60" width="500" height="450" rx="110" fill="#111"/><path d="${F}" fill="#ffd23f" stroke="#fff" stroke-width="8" stroke-linejoin="round"/></svg>`);
fs.writeFileSync(path.join(OUT, 'vercel.json'), JSON.stringify({ cleanUrls: true, trailingSlash: false }, null, 2));
console.log('ok');
