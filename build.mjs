// Build estático de Fuera de Fórmula: genera versión clara (/) y oscura (/oscura)
import fs from 'node:fs';
import path from 'node:path';

const OUT = process.argv[2] || '/home/claude/fdf';
const F_PATH = 'M74 10 H370 L300 118 H150 L108 176 L130 218 H228 L160 330 H10 L68 236 L10 118 Z';

const logo = (cls = '', id = '') => `<svg class="${cls}" viewBox="0 0 380 340" aria-hidden="true"${id ? ` id="${id}"` : ''}><path d="${F_PATH}" fill="currentColor" stroke="currentColor" stroke-width="16" stroke-linejoin="round"/></svg>`;

// Divide un texto en palabras animables (sin FOUC: el HTML ya sale troceado)
const words = (t, start = 0) => t.split(' ').map((w, i) => `<span class="w"><span style="--i:${i + start}">${w}</span></span>`).join(' ');

const arrow = `<svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const cta = (label = 'Vamos a ver qué está pasando', href = '#contacto', extra = '') =>
  `<a class="btn btn-primary ${extra}" href="${href}"><span>${label}</span>${arrow}</a>`;

const icons = {
  cal: `<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="12" cy="15.5" r="1.6"/></svg>`,
  chat: `<svg viewBox="0 0 24 24"><path d="M4 18.5V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H8l-4 3.5z"/><path d="M8.5 9.5h7M8.5 13h4.5"/></svg>`,
  board: `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16M15 4v16"/><path d="M5.5 8h2M11 8h2M11 11h2M17 8h2"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>`,
};

const problems = [
  'Tus lanzamientos ya no son tan rentables como antes.',
  'Cada vez necesitas más esfuerzo o inversión para conseguir resultados similares.',
  'Has probado VSL, embudos evergreen, webinars y otras fórmulas, pero ninguna termina de funcionar como esperabas.',
  'Has probado anuncios en Meta, captas leads, pero no consigues que suficientes se conviertan en clientes.',
  'No sabes si necesitas cambiar tu oferta, tu comunicación, la captación o directamente tu forma de vender.',
  'Tienes la sensación de estar dando vueltas, probando mil cosas y gastando tiempo y dinero sin tener claro cuál debería ser el siguiente paso.',
];

const services = [
  ['Estrategia comercial', 'Revisar tu oferta, tu modelo de venta y las oportunidades que quizá no estás aprovechando.'],
  ['Captación de clientes', 'Definir cómo atraer a las personas adecuadas y qué canales tienen sentido para tu negocio.'],
  ['Copywriting y comunicación', 'Trabajar tus mensajes, anuncios, páginas, emails y argumentos de venta para que comuniquen mejor el valor de lo que ofreces.'],
  ['Publicidad en Meta Ads', 'Plantear, lanzar y optimizar campañas de captación y venta.'],
  ['Embudos y automatizaciones', 'Diseñar e implementar sistemas de venta, desde VSL y páginas de venta hasta secuencias de email y automatizaciones.'],
  ['Lanzamientos', 'Definir la estrategia y coordinar la captación, la comunicación y las acciones necesarias para llevarlos a cabo.'],
  ['Contenido orgánico', 'Establecer una dirección de contenidos, planificar publicaciones y desarrollar ideas y guiones alineados con tu estrategia comercial.'],
];

const outcomes = [
  ['Saber qué tienes que hacer para vender más.', 'Qué vender, a quién, cómo hacerlo y qué pasos tenemos que dar. Sin hacer cosas a lo loco porque sí ni ir saltando de una estrategia a otra.'],
  ['Dejar de invertir tiempo y dinero en acciones que no tienen sentido.', 'Identificamos qué está funcionando, qué no está dando resultados y dónde merece la pena poner el foco. Porque no necesitas seguir gastando recursos en estrategias que no responden a lo que tu negocio necesita.'],
  ['Tener una comunicación que realmente represente a tu negocio.', 'Que dejes de sonar como cualquier otro experto de tu sector y transmitas por qué alguien debería elegirte a ti. Con mensajes que reflejen lo que haces, lo que defiendes y el valor real de tu oferta.'],
  ['Dejar de depender eternamente de lo que antes funcionaba.', 'Si tus lanzamientos empiezan a perder rentabilidad o tu captación se está quedando corta, buscamos nuevas oportunidades y formas de vender. Para que tu negocio tenga una dirección clara y pueda seguir evolucionando.'],
];

const stats = `
<div class="stats">
  <div class="stat reveal"><b><span data-count="2014" data-plain>2014</span></b><span>Empecé en publicidad digital</span></div>
  <div class="stat reveal" style="--d:1"><b><span data-count="37">37</span></b><span>Sectores diferentes</span></div>
  <div class="stat reveal" style="--d:2"><b><span data-count="70000">70.000</span>&nbsp;€</b><span>Invertidos en 15 días</span></div>
  <div class="stat reveal" style="--d:3"><b><span data-count="1">1</span>&nbsp;M€</b><span>De facturación</span></div>
</div>`;

const form = `
<form class="form glass reveal" id="lead" novalidate>
  <div class="form-head">
    <span class="dot"></span>
    <p>Respondo personalmente. Si no encajamos, también te lo diré.</p>
  </div>
  <div class="row">
    <label><span>Nombre</span><input name="nombre" autocomplete="name" required placeholder="¿Cómo te llamas?"></label>
    <label><span>Email</span><input name="email" type="email" autocomplete="email" inputmode="email" required placeholder="tu@email.com"></label>
  </div>
  <label><span>Tu negocio</span><input name="web" autocomplete="url" placeholder="Web o Instagram"></label>
  <label><span>Cuéntame</span><textarea name="mensaje" rows="4" required placeholder="Cómo estás vendiendo, qué has probado y qué te gustaría conseguir."></textarea></label>
  <button class="btn btn-primary btn-block" type="submit"><span>Vamos a ver qué está pasando</span>${arrow}</button>
  <div class="form-ok" role="status" aria-live="polite">
    ${logo('ok-logo')}
    <h3>Recibido.</h3>
    <p>Voy a leerlo con calma y te escribo para ver qué está pasando en tu negocio.</p>
  </div>
</form>`;

function shell({ theme, page, title, desc, body }) {
  const base = theme === 'dark' ? '/oscura' : '';
  const otherBase = theme === 'dark' ? '' : '/oscura';
  const pagePath = page === 'home' ? '' : '/sobre-mi';
  const homeHref = base || '/';
  return `<!DOCTYPE html>
<html lang="es" data-theme="${theme}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="${theme === 'dark' ? '#05070e' : '#f4f6fb'}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&display=swap">
<link rel="stylesheet" href="/assets/style.css">
<script defer src="/assets/app.js"></script>
</head>
<body class="page-${page}">
<div class="progress" aria-hidden="true"><i></i></div>
<header class="nav">
  <div class="nav-in glass">
    <a class="brand" href="${homeHref}" aria-label="Fuera de Fórmula, inicio">${logo('brand-mark')}<span>Fuera de Fórmula</span></a>
    <nav class="links" aria-label="Principal">
      ${page === 'home'
        ? `<a href="#problema">El problema</a><a href="#servicios">En qué me meto</a><a href="#como">Cómo trabajo</a><a href="${base}/sobre-mi">Sobre mí</a>`
        : `<a href="${homeHref}">Inicio</a><a href="${homeHref}#servicios">En qué me meto</a><a href="${homeHref}#como">Cómo trabajo</a>`}
    </nav>
    <div class="nav-r">
      <a class="theme" href="${otherBase}${pagePath || (otherBase ? '' : '/')}" aria-label="Cambiar a versión ${theme === 'dark' ? 'clara' : 'oscura'}" title="Versión ${theme === 'dark' ? 'clara' : 'oscura'}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg>
      </a>
      <a class="btn btn-primary btn-sm" href="#contacto"><span class="hide-s">Vamos a ver qué pasa</span><span class="show-s">Hablemos</span>${arrow}</a>
    </div>
  </div>
</header>
<main>
${body(base)}
</main>
<footer class="foot">
  <div class="wrap foot-in">
    <a class="brand" href="${homeHref}">${logo('brand-mark')}<span>Fuera de Fórmula</span></a>
    <p>Dirección estratégica y ejecución comercial.</p>
    <nav><a href="${homeHref}">Inicio</a><a href="${base}/sobre-mi">Sobre mí</a><a href="#contacto">Contacto</a></nav>
    <small>© 2026 Fuera de Fórmula</small>
  </div>
  <div class="foot-giant" aria-hidden="true">Fuera de Fórmula</div>
</footer>
<div class="sticky-cta" aria-hidden="true">${cta('Vamos a ver qué está pasando', '#contacto', 'btn-block')}</div>
</body>
</html>`;
}

const hero = (h1a, h1b, sub, kicker, secondary) => `
<section class="hero">
  <div class="aurora" data-parallax="0.25" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="hero-mark" data-parallax="-0.12" aria-hidden="true">
    <svg viewBox="0 0 380 340"><defs>
      <linearGradient id="gF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--f1)"/><stop offset="1" stop-color="var(--f2)"/></linearGradient>
      <linearGradient id="gS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--fs1)"/><stop offset="1" stop-color="var(--fs2)"/></linearGradient>
    </defs><path d="${F_PATH}" fill="url(#gF)" stroke="url(#gS)" stroke-width="16" stroke-linejoin="round"/></svg>
  </div>
  <div class="wrap hero-in">
    <p class="eyebrow pill glass load" style="--i:0"><span class="dot"></span>${kicker}</p>
    <h1 class="h-hero">${words(h1a, 1)} <em class="serif grad">${words(h1b, h1a.split(' ').length + 1)}</em></h1>
    <p class="lead load" style="--i:14">${sub}</p>
    <div class="hero-cta load" style="--i:16">
      ${cta()}
      ${secondary}
    </div>
    <ul class="trust load" style="--i:18">
      <li><b>Desde 2014</b> en publicidad digital</li>
      <li><b>37</b> sectores</li>
      <li>Hablas <b>conmigo</b>, directamente</li>
    </ul>
  </div>
  <a class="scroll-hint" href="#intro" aria-label="Seguir leyendo"><span></span></a>
</section>`;

// ---------- HOME ----------
const home = (base) => `
${hero('Si haces el mismo marketing que todo el mundo,', '¿por qué vas a tener mejores resultados?',
  '<strong>Tu negocio no necesita hacer más marketing.</strong> Necesita hacerlo de otra manera.',
  '<span class="hide-s">Fuera de Fórmula · </span>Estrategia y ejecución comercial',
  `<a class="btn btn-ghost" href="#servicios">Ver cómo trabajo</a>`)}

<section id="intro" class="sec intro">
  <div class="wrap narrow">
    <p class="big reveal">Fíjate: la solución no siempre es poner en marcha más campañas, más embudos o más lanzamientos.</p>
    <p class="big reveal muted-strong">Porque ¿y si el problema no está en hacer más cosas, sino en <em class="serif accent">entender qué necesita realmente tu negocio?</em></p>
    <div class="card glass reveal intro-card">
      ${logo('card-mark')}
      <p>Voy a meterme en tu negocio, analizar qué está pasando, detectar oportunidades que quizá estás pasando por alto y decidir contigo qué tenemos que cambiar. Después, me implico en plantear y ejecutar lo necesario para mejorar tus ventas y rentabilidad.</p>
    </div>
  </div>
</section>

<section id="problema" class="sec">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow reveal">Ahora dime si te suena esto…</p>
      <h2 class="h2 reveal">Tu negocio vende. El problema es que cada vez cuesta más conseguir los resultados que necesitas.</h2>
      <p class="p reveal">Seguramente ya has invertido en marketing, probado distintas estrategias y conseguido resultados. Pero últimamente tienes la sensación de que lo que antes funcionaba ya no responde igual.</p>
    </div>
    <ol class="pains">
      ${problems.map((t, i) => `<li class="pain glass reveal" style="--d:${i % 2}"><span class="n">0${i + 1}</span><p>${t}</p></li>`).join('')}
    </ol>
  </div>
</section>

<section class="sec scrub-sec">
  <div class="wrap narrow">
    <p class="scrub" data-scrub>Y quizá lo que más te frustra es que no sabes exactamente qué tienes que cambiar. Porque no se trata de hacer más cosas. Ni de probar otra estrategia que te recomendó Fulanito (o el gurú de turno).</p>
    <p class="punch reveal">Se trata de entender qué necesita tu negocio y <span class="hl">dejar de tomar decisiones por inercia.</span></p>
  </div>
</section>

<section id="enfoque" class="sec">
  <div class="wrap split">
    <div class="split-l">
      <h2 class="h2 sticky-h reveal">No necesitas otra agencia. <span class="accent">Necesitas a alguien que se meta en tu negocio hasta el fondo.</span></h2>
    </div>
    <div class="split-r prose">
      <p class="reveal">Mira. No voy a llegar con un paquete de servicios como si fuera la carta de un restaurante. Ni a decirte que necesitas otro embudo, más publicidad o un nuevo lanzamiento.</p>
      <p class="reveal">Primero quiero entender cómo funciona tu negocio, qué estás haciendo, qué está fallando y dónde hay oportunidades que no estás aprovechando.</p>
      <p class="reveal">A partir de ahí, definimos qué hay que cambiar, cómo lo vamos a hacer y nos ponemos manos a la obra.</p>
      <p class="reveal">Me integro en tu equipo para pensar, planificar, dirigir y ejecutar. Desde la estrategia comercial y la captación hasta el copywriting, las campañas, los embudos, los lanzamientos y todo lo que necesitemos poner en marcha.</p>
      <p class="reveal strong">No se trata de hacer más cosas. Se trata de hacer las que tu negocio necesita.</p>
      <blockquote class="callout glass reveal"><span class="q">“</span>Y no, no voy a darte siempre la razón. Si creo que estás tomando una decisión equivocada, te lo voy a decir.</blockquote>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="manifesto reveal">
      <div class="m-bg" aria-hidden="true"></div>
      <div class="m-head">
        ${logo('m-logo')}
        <div><p class="m-name">Fuera de Fórmula</p><p class="m-tag">Dirección estratégica y ejecución comercial</p></div>
      </div>
      <p class="m-not strikes">No soy <s>una agencia a la que le pides unos anuncios en Meta</s>, ni <s>un copywriter al que le pides una secuencia de emails</s>, ni <s>un consultor que te entrega un documento con recomendaciones y desaparece</s>.</p>
      <p class="m-body">Me incorporo a tu negocio para entenderlo, cuestionar lo que haga falta —porque sí, te haré preguntas incómodas— y decidir qué necesitamos cambiar para mejorar tus ventas y rentabilidad.</p>
      <p class="m-final">Y después, me implico en llevarlo a la práctica.</p>
    </div>
  </div>
</section>

<div class="marquee" aria-hidden="true"><div class="mq">${Array(2).fill(services.map(s => `<span>${s[0]}</span>${logo('mq-mark')}`).join('')).join('')}</div></div>

<section id="servicios" class="sec">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow reveal">¿En qué puedo meterme?</p>
      <h2 class="h2 reveal">En lo que tu negocio necesite. <span class="muted">Por ejemplo:</span></h2>
    </div>
    <div class="stack">
      ${services.map(([t, d], i) => `<article class="svc glass" style="--k:${i}"><div class="svc-top"><span class="n">0${i + 1}</span><span class="svc-of">/ 07</span></div><h3>${t}</h3><p>${d}</p></article>`).join('')}
    </div>
    <div class="note reveal">
      <p class="note-t">No significa que vayamos a hacerlo todo.</p>
      <p>Significa que no voy a intentar “venderte” un servicio que quizá no necesitas. Primero veremos qué tiene sentido para tu negocio y después decidimos qué ponemos en marcha.</p>
    </div>
  </div>
</section>

<section id="como" class="sec">
  <div class="wrap">
    <div class="sec-head center">
      <h2 class="h-xl reveal">Aquí hablas conmigo. <em class="serif grad">Directamente.</em></h2>
      <p class="p reveal">No vas a tener que explicar tu negocio a tres personas distintas, perseguir a una agencia para saber cómo van las cosas o preguntarte cómo va la estrategia que hemos montado. <strong>Trabajas directamente conmigo.</strong></p>
    </div>
    <h3 class="h3 center reveal">¿Cómo nos organizamos?</h3>
    <div class="org">
      <div class="org-c glass reveal"><span class="ico">${icons.cal}</span><h4>Una reunión al mes</h4><p>Revisamos cómo está avanzando el negocio, qué hemos puesto en marcha, qué resultados estamos viendo y cuáles son los siguientes hitos.</p></div>
      <div class="org-c glass reveal" style="--d:1"><span class="ico">${icons.chat}</span><h4>Seguimiento por WhatsApp</h4><p>Vamos hablando durante el trabajo para compartir avances, resolver dudas y coordinar lo que vaya surgiendo.</p></div>
      <div class="org-c glass reveal" style="--d:2"><span class="ico">${icons.board}</span><h4>Una herramienta de seguimiento compartida</h4><p>Tendrás claro dónde estamos, qué estamos trabajando y cuáles son los próximos hitos.</p></div>
    </div>
    <div class="urgent glass reveal"><span class="ico sm">${icons.bolt}</span><p><strong>Y si surge algo urgente, nos reunimos en ese momento.</strong> No vamos a esperar a la siguiente reunión mensual.</p></div>
    <p class="p center reveal narrow-p">La idea es sencilla: sabes quién está llevando tu estrategia, tienes comunicación directa conmigo y puedes seguir cómo avanza el trabajo sin tener que ir detrás de nadie.</p>
  </div>
</section>

<section id="resultados" class="sec">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow reveal">¿Qué cambia cuando trabajamos juntos?</p>
      <h2 class="h2 reveal">No se trata de hacer más marketing. <span class="muted">Ni de copiar lo que hace la competencia.</span></h2>
      <p class="p reveal">Cuando me meto en tu negocio, el objetivo no es llenar tu calendario de mil tareas y acciones. Tampoco vamos a poner en marcha otro embudo porque ahora está de moda.</p>
      <p class="p reveal strong">El objetivo es que dejes de tomar decisiones a ciegas y tengas claro qué hacer para mejorar tus ventas.</p>
    </div>
    <p class="h3 reveal">¿Y qué conseguimos con ello?</p>
    <ol class="outs">
      ${outcomes.map(([t, d], i) => `<li class="out reveal"><span class="out-n">${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}
    </ol>
  </div>
</section>

<section id="yo" class="sec yo">
  <div class="aurora soft" data-parallax="0.15" aria-hidden="true"><i></i><i></i></div>
  <div class="wrap">
    <div class="sec-head">
      <h2 class="h2 reveal">Mira, yo no aprendí marketing con un cursito de 300 euros.</h2>
      <p class="aside reveal">(Aunque estudié Empresariales, y tengo un Máster en Dirección de Marketing y un MBA jajaj).</p>
    </div>
    ${stats}
    <div class="prose narrow">
      <p class="reveal">Empecé en 2014, cuando los únicos que hacían publi en Meta eran Hawkers. Desde entonces he trabajado en 37 sectores diferentes, colaborado con agencias y participado en proyectos y lanzamientos de gran envergadura.</p>
      <p class="reveal">Sé lo que es invertir 70.000 euros en publicidad en 15 días para luego facturar 1 millón de euros. Y no te digo esto para fardar.</p>
      <p class="reveal">El motivo es otro:</p>
    </div>
    <p class="quote reveal">No hay dos negocios que necesiten <em class="serif grad">exactamente lo mismo.</em></p>
    <div class="prose narrow">
      <p class="reveal">Por eso no voy a hacer un copia y pega de la estrategia de un cliente al que le ha ido bien, ni a recomendarte la última estrategia que enseñan los gurús americanos.</p>
      <p class="reveal strong">Primero entiendo tu negocio. Luego decidimos qué vamos a hacer.</p>
      <p class="reveal"><a class="link" href="${base}/sobre-mi">Conóceme mejor ${arrow}</a></p>
    </div>
  </div>
</section>

${contact('Antes de probar otra estrategia, vamos a ver lo que pasa…')}
`;

function contact(title) {
  return `
<section id="contacto" class="sec contact">
  <div class="aurora" data-parallax="0.1" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="wrap contact-in">
    <div class="contact-l">
      <p class="eyebrow reveal">Hablemos</p>
      <h2 class="h2 reveal">${title}</h2>
      <p class="p reveal">Cuéntame cómo estás vendiendo, qué has probado y qué te gustaría conseguir.</p>
      <p class="p reveal">Quiero conocer tu negocio, entender dónde estás ahora y ver qué sentido tendría hacer a partir de aquí.</p>
      <ul class="checks reveal">
        <li>Si veo que puedo ayudarte, te contaré cómo trabajaría contigo.</li>
        <li>Y si no encajamos, también te lo diré. No tiene sentido que trabajemos juntos porque sí.</li>
      </ul>
    </div>
    <div class="contact-r">${form}</div>
  </div>
</section>`;
}

// ---------- SOBRE MÍ ----------
const about = (base) => `
${hero('Detrás de Fuera de Fórmula hay alguien', 'que no se conforma con hacer lo de siempre.',
  'Podría contarte que soy un apasionado del marketing y que es una vocación que tengo desde niño. <strong>No me gustan esas cursiladas, ni vengo a “venderte la moto”.</strong>',
  'Sobre mí',
  `<a class="btn btn-ghost" href="#intro">Seguir leyendo</a>`)}

<section id="intro" class="sec intro">
  <div class="wrap narrow">
    <p class="big reveal">Seguro que todo eso lo has leído ya en otras veinte webs. Pero prefiero contarte algo más interesante.</p>
    <p class="scrub" data-scrub>Lo que sí me gusta es meterme en los negocios. Destriparlos. Entender cómo funcionan, qué hacen para captar clientes y cuestionar lo que no tiene sentido. Con todo eso puedo detectar oportunidades de negocio que quizá nadie te ha contado…</p>
    <div class="card glass reveal intro-card">
      ${logo('card-mark')}
      <p>Porque una cosa es hacer marketing y otra muy distinta es saber qué necesita un negocio para vender más y mejor. Sin perder tu esencia. Lo que quieres comunicar (sin sonar a vendedor de crecepelo).</p>
    </div>
    <p class="punch reveal">Ahí es donde <span class="hl">empieza mi trabajo.</span></p>
  </div>
</section>

<section class="sec yo">
  <div class="aurora soft" data-parallax="0.15" aria-hidden="true"><i></i><i></i></div>
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow reveal">Since 2014</p>
      <h2 class="h2 reveal">Cuando empecé en publicidad digital, nadie vendía cursos ni mentorías.</h2>
      <p class="p reveal">Y Meta era una plataforma que daba miedo. Literal. Solo Hawkers se atrevía a anunciarse por allí…</p>
    </div>
    ${stats}
    <div class="prose narrow">
      <p class="reveal">Desde entonces he trabajado en 37 sectores diferentes, gestionando cuentas de PYMES y alguna multinacional. Y también para algún referente que seguro conoces.</p>
      <p class="reveal">Sé lo que es invertir 70.000 euros en 15 días, y ayudar a facturar un millón de euros.</p>
      <p class="reveal">También tengo carrera y dos másteres. Aunque, sinceramente, buena parte de lo que más me ha enseñado ha sido trabajar con negocios reales, enfrentarme a problemas diferentes y comprobar qué funciona y qué no.</p>
      <p class="reveal strong">Porque puedes conocer todas las herramientas, estrategias y fórmulas del mercado, pero si no sabes cuándo tiene sentido utilizarlas, no sirven de mucho.</p>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow reveal">¿Qué he aprendido después de tantos años?</p>
    </div>
    <ol class="outs">
      <li class="out reveal"><span class="out-n">1</span><div><h3>Que no hay dos negocios que necesiten exactamente lo mismo.</h3></div></li>
      <li class="out reveal"><span class="out-n">2</span><div><h3>Que una estrategia que funciona de maravilla para un cliente puede ser un desastre para otro.</h3></div></li>
      <li class="out reveal"><span class="out-n">3</span><div><h3>Que no siempre necesitas más publicidad.</h3><p>A veces necesitas revisar tu oferta, cambiar tu comunicación, mejorar la conversión o dejar de insistir en algo que ya no funciona.</p></div></li>
      <li class="out reveal"><span class="out-n">4</span><div><h3>Y que el marketing no puede ir por un lado y los números del negocio por otro.</h3><p>Puedes conseguir miles de leads, hacer un lanzamiento espectacular o aumentar la facturación y, aun así, tener un negocio que no es tan rentable como debería.</p></div></li>
    </ol>
    <p class="quote reveal">Por eso me gusta mirar más allá de las campañas y los embudos. <em class="serif grad">Quiero entender el negocio completo.</em></p>
  </div>
</section>

<section class="sec">
  <div class="wrap split">
    <div class="split-l">
      <h2 class="h2 sticky-h reveal">No estoy aquí para <span class="accent">darte siempre la razón.</span></h2>
    </div>
    <div class="split-r prose">
      <p class="reveal">Si trabajamos juntos, voy a hacerte preguntas. Algunas serán incómodas.</p>
      <p class="reveal">Voy a cuestionar decisiones, señalar cosas que quizá no estás viendo y decirte cuando creo que estás poniendo el foco donde no toca.</p>
      <p class="reveal">No porque tenga la verdad absoluta, sino porque mi trabajo no consiste en darte la razón para que estés contento conmigo.</p>
      <p class="reveal strong">Consiste en ayudarte a tomar mejores decisiones para tu negocio. Y después, implicarme en llevarlas a la práctica.</p>
      <blockquote class="callout glass reveal"><span class="q">“</span>No quiero ser otro proveedor al que tienes que perseguir para saber cómo van las cosas. Trabajarás directamente conmigo, tendrás comunicación por WhatsApp y sabrás qué estamos haciendo y cuáles son los siguientes pasos.</blockquote>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="manifesto reveal">
      <div class="m-bg" aria-hidden="true"></div>
      <div class="m-head">
        ${logo('m-logo')}
        <div><p class="m-name">Por eso existe Fuera de Fórmula</p><p class="m-tag">Dirección estratégica y ejecución comercial</p></div>
      </div>
      <p class="m-not strikes">Porque estoy convencido de que muchos negocios no necesitan <s>otra agencia</s>, <s>otro proveedor</s> o <s>una nueva estrategia sacada de una plantilla</s>.</p>
      <p class="m-body">Necesitan a alguien que entienda su negocio, tenga criterio para decidir qué hacer y se implique en ejecutarlo.</p>
      <p class="m-final">Eso es lo que hago.</p>
    </div>
    <div class="note reveal">
      <p class="note-t">No tengo una fórmula que vaya a funcionar para todo el mundo. Y tampoco quiero tenerla.</p>
      <p>Prefiero entender tu negocio y encontrar lo que tiene sentido para ti.</p>
    </div>
  </div>
</section>

${contact('¿Vemos qué está pasando en tu negocio?').replace('<p class="p reveal">Cuéntame cómo estás vendiendo', '<p class="p reveal strong">Si has llegado hasta aquí, quizá sea el momento de dejar de probar cosas por probar.</p>\n      <p class="p reveal">Cuéntame cómo estás vendiendo')}
`;

const pages = [
  { page: 'home', file: 'index.html', title: 'Fuera de Fórmula · Estrategia y ejecución comercial', desc: 'Tu negocio no necesita hacer más marketing. Necesita hacerlo de otra manera. Dirección estratégica y ejecución comercial, directamente conmigo.', body: home },
  { page: 'about', file: 'sobre-mi.html', title: 'Sobre mí · Fuera de Fórmula', desc: 'Detrás de Fuera de Fórmula hay alguien que no se conforma con hacer lo de siempre. Desde 2014, 37 sectores.', body: about },
];

for (const theme of ['light', 'dark']) {
  for (const p of pages) {
    const dir = theme === 'dark' ? path.join(OUT, 'oscura') : OUT;
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, p.file), shell({ theme, ...p }));
  }
}
fs.writeFileSync(path.join(OUT, 'assets/favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -30 440 400"><rect x="-30" y="-30" width="440" height="400" rx="90" fill="#1d3fff"/><path d="${F_PATH}" fill="#fff" stroke="#fff" stroke-width="16" stroke-linejoin="round"/></svg>`);
fs.writeFileSync(path.join(OUT, 'vercel.json'), JSON.stringify({ cleanUrls: true, trailingSlash: false }, null, 2));
console.log('ok');
