// Fuera de Fórmula — build estático. Clara en /, oscura en /oscura
import fs from 'node:fs';
import path from 'node:path';

const OUT = process.argv[2] || '/home/claude/fdf';
// F minimalista: misma silueta, geometría más limpia y esquinas casi rectas
const F = 'M70 0 H380 L312 110 H152 L118 165 L146 220 H246 L178 330 H0 L58 236 L0 110 Z';
const mark = (cls = 'mark') => `<svg class="${cls}" viewBox="-8 -8 396 346" aria-hidden="true"><path d="${F}" fill="currentColor" stroke="currentColor" stroke-width="8" stroke-linejoin="round"/></svg>`;
const arrow = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const cta = (t = 'Vamos a ver qué está pasando', href = '#contacto') => `<a class="btn" href="${href}"><span>${t}</span><i>${arrow}</i></a>`;

const pains = [
  'Tus lanzamientos ya no son tan rentables como antes.',
  'Cada vez necesitas más esfuerzo o inversión para conseguir resultados similares.',
  'Has probado VSL, embudos evergreen, webinars y otras fórmulas, pero ninguna termina de funcionar como esperabas.',
  'Captas leads con anuncios en Meta, pero no suficientes se convierten en clientes.',
  'No sabes si necesitas cambiar tu oferta, tu comunicación, la captación o directamente tu forma de vender.',
  'Sientes que das vueltas, probando mil cosas y gastando tiempo y dinero sin tener claro el siguiente paso.',
];
const services = [
  ['Estrategia comercial', 'Revisar tu oferta, tu modelo de venta y las oportunidades que no estás aprovechando.'],
  ['Captación de clientes', 'Cómo atraer a las personas adecuadas y qué canales tienen sentido para tu negocio.'],
  ['Copywriting y comunicación', 'Mensajes, anuncios, páginas, emails y argumentos de venta que comuniquen el valor real de lo que ofreces.'],
  ['Publicidad en Meta Ads', 'Plantear, lanzar y optimizar campañas de captación y venta.'],
  ['Embudos y automatizaciones', 'Sistemas de venta: VSL, páginas de venta, secuencias de email y automatizaciones.'],
  ['Lanzamientos', 'Estrategia y coordinación de la captación, la comunicación y todas las acciones.'],
  ['Contenido orgánico', 'Dirección de contenidos, planificación e ideas y guiones alineados con tu estrategia comercial.'],
];
const outcomes = [
  ['Sabes qué tienes que hacer para vender más.', 'Qué vender, a quién, cómo y qué pasos dar. Sin ir saltando de una estrategia a otra.'],
  ['Dejas de gastar tiempo y dinero en lo que no tiene sentido.', 'Vemos qué funciona, qué no y dónde merece la pena poner el foco.'],
  ['Tu comunicación por fin representa a tu negocio.', 'Dejas de sonar como cualquier otro experto de tu sector y se entiende por qué elegirte a ti.'],
  ['Dejas de depender de lo que antes funcionaba.', 'Si los lanzamientos pierden rentabilidad o la captación se queda corta, buscamos nuevas formas de vender.'],
];
const stats = `
    <div class="stats rv">
      <div><b>2014</b><span>Empecé en publicidad digital</span></div>
      <div><b>37</b><span>Sectores diferentes</span></div>
      <div><b>70.000 €</b><span>Invertidos en 15 días</span></div>
      <div><b>1 M€</b><span>Facturados en ese lanzamiento</span></div>
    </div>`;

const form = `
<form class="form" id="lead" novalidate>
  <div class="row">
    <label><span>Nombre</span><input name="nombre" autocomplete="name" required></label>
    <label><span>Email</span><input name="email" type="email" autocomplete="email" inputmode="email" required></label>
  </div>
  <label><span>Web o Instagram de tu negocio</span><input name="web" autocomplete="url"></label>
  <label><span>Cuéntame cómo vendes, qué has probado y qué quieres conseguir</span><textarea name="mensaje" rows="4" required></textarea></label>
  <button class="btn btn-block" type="submit"><span>Vamos a ver qué está pasando</span><i>${arrow}</i></button>
  <p class="form-note">Te respondo yo, personalmente.</p>
  <div class="form-ok" role="status" aria-live="polite"><p class="h3">Recibido.</p><p>Lo leo con calma y te escribo para ver qué está pasando en tu negocio.</p></div>
</form>`;

const contact = (title, intro) => `
<section class="panel" id="contacto">
  <div class="grid-2 contact">
    <div>
      <p class="label">Hablemos</p>
      <h2 class="h2 rv">${title}</h2>
      ${intro}
      <p class="p rv">Si veo que puedo ayudarte, te cuento cómo trabajaría contigo. Y si no encajamos, también te lo diré. No tiene sentido trabajar juntos porque sí.</p>
    </div>
    <div class="rv">${form}</div>
  </div>
</section>`;

function shell({ theme, page, title, desc, body }) {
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
<meta name="theme-color" content="${theme === 'dark' ? '#0a0a0b' : '#f3f3f1'}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/assets/style.css">
<script defer src="/assets/app.js"></script>
</head>
<body>
<header class="nav">
  <div class="nav-in">
    <a class="logo" href="${home}" aria-label="Fuera de Fórmula">${mark()}<span>Fuera de Fórmula</span></a>
    <nav class="links">
      ${page === 'home'
        ? `<a href="#problema">El problema</a><a href="#servicios">Servicios</a><a href="#como">Cómo trabajo</a><a href="${base}/sobre-mi">Sobre mí</a>`
        : `<a href="${home}">Inicio</a><a href="${home}#servicios">Servicios</a><a href="${home}#como">Cómo trabajo</a><a href="${base}/sobre-mi" aria-current="page">Sobre mí</a>`}
    </nav>
    <a class="theme" href="${other}" aria-label="Ver versión ${theme === 'dark' ? 'clara' : 'oscura'}"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg></a>
    <a class="btn btn-sm" href="#contacto"><span>Hablemos</span><i>${arrow}</i></a>
  </div>
</header>
<main>
${body(base)}
</main>
<footer class="foot">
  <a class="logo" href="${home}">${mark()}<span>Fuera de Fórmula</span></a>
  <p>Dirección estratégica y ejecución comercial</p>
  <nav><a href="${home}">Inicio</a><a href="${base}/sobre-mi">Sobre mí</a><a href="#contacto">Contacto</a></nav>
  <small>© 2026</small>
</footer>
</body>
</html>`;
}

const homeBody = (base) => `
<section class="panel hero">
  <p class="label load">Estrategia y ejecución comercial</p>
  <h1 class="h1 load">Si haces el mismo marketing que todo el mundo, <span class="soft">¿por qué vas a tener mejores resultados?</span></h1>
  <p class="lead load">Tu negocio no necesita hacer más marketing. Necesita hacerlo de otra manera. Me meto en tu negocio, veo qué está pasando y decido contigo qué cambiar. Después, lo ejecuto.</p>
  <div class="actions load">${cta()}<a class="btn btn-ghost" href="#servicios"><span>Ver cómo trabajo</span></a></div>
  <ul class="facts load">
    <li><b>Desde 2014</b><span>en publicidad digital</span></li>
    <li><b>37 sectores</b><span>trabajados</span></li>
    <li><b>Directo</b><span>hablas conmigo, no con un equipo</span></li>
  </ul>
</section>

<section class="panel" id="problema">
  <div class="grid-2">
    <div>
      <p class="label">01 · ¿Te suena?</p>
      <h2 class="h2 rv">Tu negocio vende. Pero cada vez cuesta más conseguir los resultados que necesitas.</h2>
      <p class="p rv">Has invertido en marketing, has probado estrategias y has tenido resultados. Pero lo que antes funcionaba ya no responde igual.</p>
    </div>
    <ol class="list rv">${pains.map(t => `<li>${t}</li>`).join('')}</ol>
  </div>
  <div class="closing rv">
    <p>Lo que más frustra es no saber exactamente qué tienes que cambiar. No se trata de hacer más cosas, ni de probar otra estrategia que te recomendó el gurú de turno.</p>
    <p class="strong">Se trata de entender qué necesita tu negocio y dejar de decidir por inercia.</p>
  </div>
</section>

<section class="panel dark">
  <div class="grid-2">
    <div>
      <p class="label">02 · El enfoque</p>
      <h2 class="h2 rv">No necesitas otra agencia. Necesitas a alguien que se meta en tu negocio hasta el fondo.</h2>
    </div>
    <div class="rv">
      <p class="p">No llego con un paquete de servicios como si fuera la carta de un restaurante. Primero entiendo cómo funciona tu negocio, qué está fallando y dónde hay oportunidades. Después definimos qué cambiar y nos ponemos manos a la obra.</p>
      <p class="p">Me integro en tu equipo para pensar, planificar, dirigir y ejecutar: estrategia, captación, copy, campañas, embudos y lanzamientos.</p>
      <ul class="nots">
        <li><span>No soy</span> una agencia a la que le pides anuncios.</li>
        <li><span>No soy</span> un copywriter al que le pides emails.</li>
        <li><span>No soy</span> un consultor que entrega un documento y desaparece.</li>
      </ul>
      <p class="p strong">Y no voy a darte siempre la razón. Si creo que te equivocas, te lo diré.</p>
    </div>
  </div>
</section>

<section class="panel" id="servicios">
  <p class="label">03 · Servicios</p>
  <h2 class="h2 rv">¿En qué puedo meterme? En lo que tu negocio necesite.</h2>
  <div class="cards">${services.map(([t, d], i) => `<article class="card rv"><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}
    <article class="card card-note rv"><h3>No significa hacerlo todo.</h3><p>No voy a venderte un servicio que no necesitas. Primero vemos qué tiene sentido y después decidimos qué ponemos en marcha.</p></article>
  </div>
</section>

<section class="panel" id="como">
  <div class="grid-2">
    <div>
      <p class="label">04 · Cómo trabajo</p>
      <h2 class="h2 rv">Aquí hablas conmigo. Directamente.</h2>
      <p class="p rv">Sin explicar tu negocio a tres personas distintas ni perseguir a nadie para saber cómo van las cosas.</p>
    </div>
    <ul class="steps rv">
      <li><b>Una reunión al mes</b><span>Revisamos avances, resultados y los siguientes hitos.</span></li>
      <li><b>Seguimiento por WhatsApp</b><span>Avances, dudas y coordinación en el día a día.</span></li>
      <li><b>Herramienta de seguimiento compartida</b><span>Siempre sabes dónde estamos y qué viene después.</span></li>
      <li><b>Si surge algo urgente</b><span>Nos reunimos en ese momento. No esperamos a la reunión mensual.</span></li>
    </ul>
  </div>
</section>

<section class="panel">
  <p class="label">05 · Qué cambia</p>
  <h2 class="h2 rv">El objetivo no es hacer más marketing. Es que dejes de decidir a ciegas.</h2>
  <ol class="outs">${outcomes.map(([t, d], i) => `<li class="rv"><span class="num">${String(i + 1).padStart(2, '0')}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol>
</section>

<section class="panel">
  <div class="grid-2">
    <div>
      <p class="label">06 · Quién está detrás</p>
      <h2 class="h2 rv">No aprendí marketing con un cursito de 300 euros.</h2>
      <p class="p rv">Aunque estudié Empresariales, tengo un Máster en Dirección de Marketing y un MBA. Empecé en 2014, cuando los únicos que hacían publi en Meta eran Hawkers.</p>
      <p class="p rv">Sé lo que es invertir 70.000 € en publicidad en 15 días para facturar un millón. Y de todo eso aprendí algo: no hay dos negocios que necesiten exactamente lo mismo.</p>
      <p class="rv"><a class="more" href="${base}/sobre-mi">Más sobre mí ${arrow}</a></p>
    </div>
    ${stats}
  </div>
</section>

${contact('Antes de probar otra estrategia, veamos qué está pasando.', '<p class="p rv">Cuéntame cómo estás vendiendo, qué has probado y qué te gustaría conseguir. Quiero entender tu negocio antes de decirte qué haría yo.</p>')}
`;

const aboutBody = (base) => `
<section class="panel hero">
  <p class="label load">Sobre mí</p>
  <h1 class="h1 load">Detrás de Fuera de Fórmula hay alguien <span class="soft">que no se conforma con hacer lo de siempre.</span></h1>
  <p class="lead load">No te voy a contar que es mi vocación desde niño. Eso ya lo has leído en otras veinte webs. Lo que sí me gusta es meterme en los negocios, destriparlos y cuestionar lo que no tiene sentido. Ahí encuentro oportunidades que quizá nadie te ha contado.</p>
  <div class="actions load">${cta()}</div>
</section>

<section class="panel">
  <div class="grid-2">
    <div>
      <p class="label">Desde 2014</p>
      <h2 class="h2 rv">Cuando empecé, nadie vendía cursos ni mentorías.</h2>
      <p class="p rv">Meta daba miedo. Solo Hawkers se atrevía a anunciarse allí. Desde entonces he trabajado en 37 sectores, con PYMES, alguna multinacional y algún referente que seguro conoces.</p>
      <p class="p rv">Tengo carrera y dos másteres, pero lo que más me ha enseñado es trabajar con negocios reales y comprobar qué funciona y qué no. Puedes conocer todas las fórmulas, pero si no sabes cuándo usarlas, no sirven de mucho.</p>
    </div>
    ${stats}
  </div>
</section>

<section class="panel">
  <p class="label">Lo que he aprendido</p>
  <h2 class="h2 rv">El marketing no puede ir por un lado y los números del negocio por otro.</h2>
  <ol class="outs">
    <li class="rv"><span class="num">01</span><div><h3>No hay dos negocios que necesiten lo mismo.</h3><p>Lo que funciona de maravilla para un cliente puede ser un desastre para otro.</p></div></li>
    <li class="rv"><span class="num">02</span><div><h3>No siempre necesitas más publicidad.</h3><p>A veces toca revisar la oferta, cambiar la comunicación, mejorar la conversión o dejar de insistir en algo que ya no funciona.</p></div></li>
    <li class="rv"><span class="num">03</span><div><h3>Facturar más no es lo mismo que ganar más.</h3><p>Puedes tener miles de leads y un lanzamiento espectacular, y aun así un negocio que no es tan rentable como debería. Por eso miro el negocio completo.</p></div></li>
  </ol>
</section>

<section class="panel dark">
  <div class="grid-2">
    <div>
      <p class="label">Cómo soy trabajando</p>
      <h2 class="h2 rv">No estoy aquí para darte siempre la razón.</h2>
    </div>
    <div class="rv">
      <p class="p">Voy a hacerte preguntas, algunas incómodas. Voy a cuestionar decisiones y decirte cuándo creo que estás poniendo el foco donde no toca. No porque tenga la verdad absoluta, sino porque mi trabajo es ayudarte a decidir mejor. Y después, implicarme en llevarlo a la práctica.</p>
      <p class="p">Trabajarás directamente conmigo, por WhatsApp, sabiendo siempre qué estamos haciendo y qué viene después.</p>
      <p class="p strong">No tengo una fórmula que funcione para todo el mundo. Y tampoco quiero tenerla.</p>
    </div>
  </div>
</section>

${contact('¿Vemos qué está pasando en tu negocio?', '<p class="p rv">Si has llegado hasta aquí, quizá sea el momento de dejar de probar cosas por probar. Cuéntame cómo vendes, qué has probado y qué te gustaría conseguir.</p>')}
`;

const pages = [
  { page: 'home', file: 'index.html', title: 'Fuera de Fórmula · Estrategia y ejecución comercial', desc: 'Tu negocio no necesita hacer más marketing. Necesita hacerlo de otra manera. Estrategia y ejecución comercial, directamente conmigo.', body: homeBody },
  { page: 'about', file: 'sobre-mi.html', title: 'Sobre mí · Fuera de Fórmula', desc: 'Detrás de Fuera de Fórmula hay alguien que no se conforma con hacer lo de siempre. Desde 2014, 37 sectores.', body: aboutBody },
];
for (const theme of ['light', 'dark']) for (const p of pages) {
  const dir = theme === 'dark' ? path.join(OUT, 'oscura') : OUT;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, p.file), shell({ theme, ...p }));
}
fs.writeFileSync(path.join(OUT, 'assets/favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -60 500 450"><rect x="-60" y="-60" width="500" height="450" rx="110" fill="#111"/><path d="${F}" fill="#fff" stroke="#fff" stroke-width="8" stroke-linejoin="round"/></svg>`);
fs.writeFileSync(path.join(OUT, 'vercel.json'), JSON.stringify({ cleanUrls: true, trailingSlash: false }, null, 2));
console.log('ok');
