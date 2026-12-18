// Genera comite-17-dic/index.html (estático, sin CDN). Uso: node _generar.cjs
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, 'index.html');

/* ---------- helpers de mockups (todo en unidades de 1080 px de ancho) ---------- */
const u = n => `calc(${n}*var(--u))`;
const st = o => Object.entries(o).map(([k, v]) => {
  const px = ['left','top','right','bottom','width','height','font-size','padding','margin-top','margin-bottom','gap','border-radius','letter-spacing','border-width'];
  if (typeof v === 'number' && px.includes(k)) return `${k}:${u(v)}`;
  return `${k}:${v}`;
}).join(';');
const F = n => `assets/fotos/${n}.webp`;
const lam = (img, x, y, w, alt, bg = '#fff', extra = '') =>
  `<div class="ml" style="${st({ left: x, top: y, width: w, height: Math.round(w * 4 / 3) })};background:${bg};${extra}"><img src="${F(img)}" alt="${alt}"></div>`;
const T = (cls, txt, o) => `<div class="${cls}" style="${st(o)}">${txt}</div>`;
const top = (right = '') => `<div class="mtop"><span class="mbrand"><img src="assets/logo-mark.png" alt="">Esperanza Arcila</span><span class="mn">${right}</span></div>`;
const band = (color, name, price, cta, sub, cop = true) =>
  `<div class="mband" style="background:${color}"><div class="mbl"><div class="mbn">${name}</div><div class="mbp">${price}${cop ? '<small>COP</small>' : ''}</div></div><div class="mbc">${cta}<small>${sub}</small></div></div>`;
const mk = (ratio, bg, inner, label) =>
  `<div class="mk ${ratio}" role="img" aria-label="${label}" tabindex="0"><div class="mkin" style="background:${bg}">${inner}</div></div>`;
const f45 = (bg, inner, label) => mk('r45', bg, inner, label);
const f916 = (bg, inner, label) => mk('r916', bg, inner, label);
const CREAM = '#FBF6EE', INK = '#2B1D17';
const C = { purple: '#7A3E9A', wine: '#5C1F2E', teal: '#1FA898', pink: '#E8418A', orange: '#F06A1E', yellow: '#F2B11B' };
const WA = `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M12 2.5a9.500 9.500 0 0 0-8.200 14.300L2.500 21.500l4.900-1.300A9.500 9.500 0 1 0 12 2.500z"/></svg>`;
const LINK = `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1"/><path d="M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/></svg>`;

/* ---------- datos ---------- */
const money = n => '$' + n.toLocaleString('es-CO');
const LIBRETAS = [
  { id: 'arbol', n: 'Árbol de Navidad', f: 'libreta-arbol', frase: 'Para escribir la magia de la Navidad' },
  { id: 'colibri', n: 'Colibrí', f: 'libreta-colibri', frase: 'Para anotar lo bueno de cada día' },
  { id: 'delfin', n: 'Delfín', f: 'libreta-delfin', frase: 'Para que tus ideas fluyan con alegría' },
  { id: 'dinosaurio', n: 'Dinosaurio', f: 'libreta-dinosaurio', frase: 'Para imaginar en grande' },
];
const COMBOS = [
  { n: 'Navidad', libN: 'Árbol de Navidad', lib: 'libreta-arbol', fig: 'pieza-arbol', figN: 'Árbol de Navidad en madera', figP: 127500, suma: 172500, diez: 155250, com: 155000 },
  { n: 'Colibrí', libN: 'Colibrí', lib: 'libreta-colibri', fig: 'pieza-colibri', figN: 'Colibrí en madera', figP: 150000, suma: 195000, diez: 175500, com: 175000 },
  { n: 'Delfín', libN: 'Delfín', lib: 'libreta-delfin', fig: 'pieza-delfin', figN: 'Delfín en madera', figP: 170000, suma: 215000, diez: 193500, com: 193000 },
  { n: 'Dinosaurio', libN: 'Dinosaurio', lib: 'libreta-dinosaurio', fig: 'pieza-dinosaurio', figN: 'Dinosaurio en madera', figP: 170000, suma: 215000, diez: 193500, com: 193000 },
];
const PIEZAS = [
  { n: 'Árbol de Navidad', f: 'pieza-arbol', p: 127500 },
  { n: 'Santa Claus', f: 'pieza-santa', p: 150000 },
  { n: 'Reno Rojo', f: 'pieza-reno-rojo', p: 150000 },
  { n: 'Media Luna Navideña', f: 'pieza-media-luna', p: 127500 },
  { n: 'Corazón', f: 'pieza-corazon', p: 127500 },
  { n: 'Colibrí', f: 'pieza-colibri', p: 150000 },
  { n: 'León', f: 'pieza-leon', p: 150000 },
  { n: 'Sirena', f: 'pieza-sirena', p: 170000 },
];
const P = n => PIEZAS.find(x => x.n === n);

/* =====================  MOCKUPS  ===================== */

/* --- M1 Carrusel "4 libretas, $45.000" --- */
const m1 = [
  f45(CREAM,
    top('1/4') +
    T('mh', '4 libretas,<br><span style="color:#7A3E9A">$45.000</span>', { left: 72, top: 140, width: 936, 'font-size': 112, 'line-height': .98 }) +
    T('mnote', 'para regalar o para ti', { left: 72, top: 400, width: 330, 'font-size': 38 }) +
    T('mtxt', 'Portada:<br><b>Árbol de Navidad</b><br><br>80 hojas<br>19 × 14 cm<br>Portada plastificada', { left: 72, top: 520, width: 320, 'font-size': 30, 'line-height': 1.4 }) +
    lam('libreta-arbol', 428, 400, 580, 'Libreta Árbol de Navidad, portada completa', '#fff') +
    band(C.purple, 'Libreta Árbol de Navidad', '$45.000', 'Solo 22 libretas', 'hasta agotar existencias'),
    'Lámina 1 del carrusel: 4 libretas, $45.000, con la libreta Árbol de Navidad'),
  f45('#fff',
    top('2/4') +
    T('mnote', 'elige tu mundo', { left: 72, top: 130, width: 600, 'font-size': 46 }) +
    T('mh', 'Cuatro portadas,<br>un solo precio.', { left: 72, top: 195, width: 936, 'font-size': 84, 'line-height': 1 }) +
    LIBRETAS.map((l, i) => lam(l.f, 72 + i * 238, 450, 222, 'Libreta ' + l.n, '#fff', 'box-shadow:0 2px 5px rgba(43,29,23,.10),0 18px 36px -18px rgba(43,29,23,.45)') +
      T('mcap', `<b>${l.n}</b>${l.frase}`, { left: 72 + i * 238, top: 770, width: 222, 'font-size': 24, 'line-height': 1.3 })).join('') +
    T('mh', '$45.000 <span style="font-size:.4em;font-family:Manrope;font-weight:800;color:#76655A">cada una</span>', { left: 72, top: 1010, width: 936, 'font-size': 100 }) +
    band(C.purple, 'Páginas de Ensueño', '4 diseños', 'Pídela por WhatsApp', 'estándar, sin personalizar', false),
    'Lámina 2: las cuatro libretas con su frase'),
  f45(CREAM,
    top('3/4') +
    lam('libreta-colibri-interior', 72, 190, 560, 'Interior de la libreta Colibrí', '#fff') +
    T('mnote', 'por dentro', { left: 676, top: 210, width: 330, 'font-size': 46 }) +
    T('mh', '80 hojas<br>para lo que<br>quieras<br>escribir.', { left: 676, top: 280, width: 340, 'font-size': 56, 'line-height': 1.04 }) +
    T('mtxt', 'Tamaño 19 × 14 cm.<br>Portada plastificada para que dure.', { left: 676, top: 700, width: 330, 'font-size': 30, 'line-height': 1.4 }) +
    T('mtxt', 'Es una libreta estándar: la que ves es la que recibes.', { left: 72, top: 990, width: 936, 'font-size': 32, 'line-height': 1.4 }) +
    band(C.purple, 'Libreta Páginas de Ensueño', '$45.000', 'Pídela por WhatsApp', 'enlace en el perfil'),
    'Lámina 3: interior de la libreta'),
  f45(INK,
    top('4/4').replace('class="mtop"', 'class="mtop dk"') +
    T('mh lt', 'Solo 22.<br>Hasta agotar<br>existencias.', { left: 72, top: 170, width: 936, 'font-size': 104, 'line-height': .98 }) +
    T('mcard', `<b>Entrega a domicilio</b>23 y 24 de diciembre en Cajicá, Chía y Bogotá.<br><br><b>Resto del país</b>Te llega la primera semana de enero, justo para estrenar el año.`, { left: 72, top: 560, width: 936, padding: 44, 'font-size': 34, 'line-height': 1.4 }) +
    T('mpill', `${WA} Escríbenos por WhatsApp`, { left: 72, top: 1010, 'font-size': 36 }) +
    T('mtxt lt', 'Los dos enlaces están en el perfil.<br>esperanzaarcila.com', { left: 72, top: 1130, width: 936, 'font-size': 28, 'line-height': 1.4 }),
    'Lámina 4: solo 22, fechas de entrega y cómo pedir'),
];

/* --- M2 Carrusel "Juntas, menos" --- */
const m2 = [
  f45(CREAM,
    top('1/5') +
    T('mnote', 'libreta y figura hermana', { left: 72, top: 130, width: 900, 'font-size': 46 }) +
    T('mh', 'Juntas,<br><span style="color:#0E8C7D">menos.</span>', { left: 72, top: 195, width: 936, 'font-size': 128, 'line-height': .96 }) +
    COMBOS.map((c, i) => lam(c.lib, 72 + i * 238, 520, 222, 'Libreta ' + c.n) + lam(c.fig, 72 + i * 238, 520 + 296 + 14, 222, c.figN, '#d6d2cc')).join('') +
    T('mtxt', 'Llévalas juntas y paga el <b>10 % menos</b>. O elige solo una.', { left: 72, top: 1138, width: 936, 'font-size': 30, 'line-height': 1.3 }) +
    band(C.teal, '4 combos', 'desde $155.000', 'Pídelos por WhatsApp', 'hasta agotar existencias'),
    'Lámina 1: Juntas, menos, con las cuatro libretas y sus figuras'),
  ...COMBOS.map((c, i) => f45('#fff',
    top(`${i + 2}/5`) +
    T('mnote', 'combo', { left: 72, top: 130, width: 300, 'font-size': 46 }) +
    T('mh', c.n, { left: 72, top: 185, width: 936, 'font-size': 100, 'line-height': 1 }) +
    lam(c.lib, 72, 330, 400, 'Libreta ' + c.n) +
    T('mplus', '+', { left: 472, top: 560, width: 136, 'font-size': 110, 'text-align': 'center' }) +
    lam(c.fig, 608, 330, 400, c.figN, '#d6d2cc') +
    T('mcap', `<b>Libreta ${c.libN}</b>${money(45000)}`, { left: 72, top: 880, width: 400, 'font-size': 28 }) +
    T('mcap', `<b>${c.figN}</b>${money(c.figP)}`, { left: 608, top: 880, width: 400, 'font-size': 28 }) +
    T('mprice', `<s>${money(c.suma)}</s> <i>por separado</i>`, { left: 72, top: 1000, width: 936, 'font-size': 44 }) +
    T('mh', `<span style="color:#0E8C7D">${money(c.com)}</span> <span style="font-size:.34em;font-family:Manrope;font-weight:800;color:#76655A">los dos, 10 % menos</span>`, { left: 72, top: 1056, width: 936, 'font-size': 110, 'line-height': 1 }) +
    band(C.teal, `Combo ${c.n}`, 'Ahorras ' + money(c.suma - c.com), 'Pídelo por WhatsApp', 'libreta y figura', false),
    `Lámina ${i + 2}: combo ${c.n}, precio tachado ${money(c.suma)} y precio de combo ${money(c.com)}`)),
];

/* --- M3 Carrusel Navidad con las piezas --- */
const pair = (a, b, n, small) => f45(CREAM,
  top(`${n}/5`) +
  [a, b].map((nm, i) => { const p = P(nm); const x = 72 + i * 496;
    return lam(p.f, x, 170, 440, p.n, '#d6d2cc') +
      T('mcap', `<b>${p.n}</b>`, { left: x, top: 780, width: 440, 'font-size': 38 }) +
      T('mchip', money(p.p), { left: x, top: 850, 'font-size': 40 }); }).join('') +
  T('mtxt', small, { left: 72, top: 990, width: 936, 'font-size': 32, 'line-height': 1.4 }) +
  band(C.wine, 'Pintadas a mano, una por una', 'desde $127.500', 'Pídela por WhatsApp', 'certificado firmado'),
  `Lámina ${n}: ${a} y ${b} con su precio`);
const m3 = [
  f45(CREAM,
    top('1/5') +
    T('mnote', 'navidad con las piezas', { left: 72, top: 130, width: 900, 'font-size': 46 }) +
    T('mh', 'Para tu Navidad,<br>una figura<br>pintada a mano.', { left: 72, top: 190, width: 640, 'font-size': 82, 'line-height': 1 }) +
    lam('pieza-arbol', 480, 440, 528, 'Árbol de Navidad pintado a mano', '#d6d2cc') +
    T('mtxt', 'Cada una la pinto yo, con su certificado firmado.', { left: 72, top: 700, width: 360, 'font-size': 30, 'line-height': 1.4 }) +
    band(C.wine, 'Árbol de Navidad', '$127.500', 'Pídelo por WhatsApp', 'enlace en el perfil'),
    'Lámina 1: Para tu Navidad, una figura pintada a mano, con el Árbol de Navidad'),
  pair('Santa Claus', 'Reno Rojo', 2, 'Navidad en el alma: dos para el pesebre de la sala o para regalar.'),
  pair('Media Luna Navideña', 'Corazón', 3, 'Una para la mesa de Navidad y otra para decir “para ti”.'),
  pair('Colibrí', 'León', 4, 'Para quien no pone árbol: un regalo de Año Nuevo con significado.'),
  f45(CREAM,
    top('5/5') +
    lam('pieza-sirena', 72, 170, 440, 'Sirena pintada a mano', '#d6d2cc') +
    T('mcap', '<b>Sirena</b>', { left: 72, top: 780, width: 440, 'font-size': 38 }) +
    T('mchip', money(170000), { left: 72, top: 850, 'font-size': 40 }) +
    T('mcard dk', `<b>Entrega a domicilio</b>23 y 24 de diciembre en Cajicá, Chía y Bogotá.<br><br><b>Otras ciudades</b>Llega en enero: regalo de Año Nuevo.`, { left: 556, top: 170, width: 452, padding: 36, 'font-size': 30, 'line-height': 1.4 }) +
    T('mtxt', 'Escríbeme por WhatsApp y te cuento cuáles tengo listas.', { left: 556, top: 800, width: 452, 'font-size': 30, 'line-height': 1.4 }) +
    band(C.wine, 'Pedidos para el 23 y 24', 'por WhatsApp', 'Enlace en el perfil', 'esperanzaarcila.com', false),
    'Lámina 5: Sirena y las fechas de entrega'),
];

/* --- M4 Historias 9:16 con sticker de enlace --- */
const sticker = (txt, y) => `<div class="mstk" style="${st({ left: 190, top: y, width: 700, height: 118, 'font-size': 38 })}">${LINK}<span>${txt}</span></div>`;
const m4 = [
  f916(CREAM,
    T('mnote c', 'Libretas Páginas de Ensueño', { left: 40, top: 262, width: 1000, 'font-size': 52 }) +
    T('mh c', 'Solo 22 libretas.', { left: 40, top: 330, width: 1000, 'font-size': 112, 'line-height': 1 }) +
    lam('libreta-arbol', 240, 520, 600, 'Libreta Árbol de Navidad', '#fff') +
    T('mh c', '<span style="color:#7A3E9A">$45.000</span>', { left: 40, top: 1350, width: 1000, 'font-size': 124, 'line-height': 1 }) +
    sticker('Ver las libretas', 1530),
    'Historia 1: Solo 22 libretas, $45.000, con sticker de enlace'),
  f916(C.wine,
    T('mnote c lt', 'Entrega a domicilio', { left: 40, top: 262, width: 1000, 'font-size': 52 }) +
    T('mh c lt', 'El 23 y el 24,<br>en Cajicá,<br>Chía y Bogotá.', { left: 40, top: 330, width: 1000, 'font-size': 100, 'line-height': 1 }) +
    lam('pieza-santa', 290, 760, 500, 'Santa Claus pintado a mano', '#d6d2cc') +
    T('mh c lt', 'Santa Claus <span style="font-family:Manrope;font-size:.78em;font-weight:800;color:#FFD36B">$150.000</span>', { left: 40, top: 1440, width: 1000, 'font-size': 76, 'line-height': 1 }) +
    sticker('Ver las piezas', 1560),
    'Historia 2: entrega a domicilio el 23 y 24, con Santa Claus y sticker de enlace'),
];

/* --- M5 Anuncio 4:5 con video de 15 segundos --- */
const frame = (inner, bg, label) => f45(bg, inner, label);
const ad = frame(
  `<div class="mph" style="inset:0"><img src="${F('esperanza-pintando')}" alt="Esperanza pintando una figura de madera en su mesa de trabajo" style="object-position:50% 40%"></div>` +
  `<div class="mshade" style="background:linear-gradient(180deg,rgba(25,14,9,.78) 0%,rgba(25,14,9,.40) 26%,rgba(25,14,9,0) 44%,rgba(25,14,9,0) 58%,rgba(25,14,9,.86) 100%)"></div>` +
  T('mh lt', 'Una libreta que no se parece a ninguna.', { left: 72, top: 90, width: 900, 'font-size': 92, 'line-height': 1 }) +
  T('mh lt', '$45.000', { left: 72, top: 1040, width: 600, 'font-size': 150, 'line-height': 1 }) +
  T('mtxt lt', '<b>Solo 22.</b> Escríbenos por WhatsApp.', { left: 72, top: 1215, width: 936, 'font-size': 38, 'line-height': 1.3 }) +
  `<div class="mtime" style="${st({ right: 56, top: 1052, 'font-size': 26 })}">Video · 0:15</div>`,
  '#2B1D17', 'Anuncio 4:5: Una libreta que no se parece a ninguna. $45.000.');
const sb = [
  ['0 a 3 s', 'Esperanza pinta. Texto: “Una libreta que no se parece a ninguna.”',
    frame(`<div class="mph" style="inset:0"><img src="${F('esperanza-pintando')}" alt="" style="object-position:50% 40%"></div><div class="mshade" style="background:linear-gradient(180deg,rgba(25,14,9,.8),rgba(25,14,9,0) 50%)"></div>` + T('mh lt', 'Una libreta que no se parece a ninguna.', { left: 72, top: 90, width: 900, 'font-size': 100, 'line-height': 1 }), INK, 'Cuadro 1')],
  ['3 a 8 s', 'Las cuatro portadas, una a una: Árbol, Colibrí, Delfín, Dinosaurio.',
    frame(LIBRETAS.map((l, i) => lam(l.f, 72 + (i % 2) * 478, 120 + Math.floor(i / 2) * 560, 430, 'Libreta ' + l.n, '#fff')).join(''), CREAM, 'Cuadro 2')],
  ['8 a 12 s', 'El precio solo, grande: $45.000.',
    frame(T('mh lt c', '$45.000', { left: 40, top: 470, width: 1000, 'font-size': 230, 'line-height': 1 }) + T('mtxt lt c', 'cada una', { left: 40, top: 740, width: 1000, 'font-size': 52 }), C.purple, 'Cuadro 3')],
  ['12 a 15 s', 'Cierre: Solo 22. Escríbenos por WhatsApp.',
    frame(T('mh lt', 'Solo 22.', { left: 72, top: 330, width: 936, 'font-size': 150, 'line-height': 1 }) + T('mpill', `${WA} Escríbenos por WhatsApp`, { left: 72, top: 620, 'font-size': 38 }) + T('mtxt lt', 'Entrega a domicilio el 23 y 24 en Cajicá, Chía y Bogotá.', { left: 72, top: 820, width: 900, 'font-size': 36, 'line-height': 1.4 }), INK, 'Cuadro 4')],
];

/* =====================  CAPTIONS (Copy, voz de Esperanza)  ===================== */
const CAP = {
  c1: `Pinté cuatro mundos y los puse en la portada de una libreta: el Árbol de Navidad, el Colibrí, el Delfín y el Dinosaurio.

Cada una trae 80 hojas, mide 19 × 14 cm y tiene la portada plastificada para que dure. Cuestan $45.000.

Solo tengo 22. Las recibo el 23 de diciembre y las entrego a domicilio ese día y el 24 en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Si vives en otra ciudad, te llegan la primera semana de enero, justo para estrenar el año.

Escríbeme por WhatsApp o entra a la tienda (los dos enlaces están en mi perfil) y te aparto la tuya.

#EsperanzaArcila #ArteHechoAMano #HechoEnColombia #Cajicá`,
  c2: `Cada libreta tiene su figura de madera hermana, pintada por mí con el mismo mundo de la portada.

Si te las llevas juntas, te hago el 10 % menos:
Navidad (libreta y Árbol de Navidad): $155.000, antes $172.500.
Colibrí: $175.000, antes $195.000.
Delfín: $193.000, antes $215.000.
Dinosaurio: $193.000, antes $215.000.

También puedes llevar solo la libreta ($45.000) o solo la figura. Las figuras las pinto a mano: antes de que pagues te confirmo si la tengo lista o la fecha exacta en que te la entrego.

Escríbeme por WhatsApp o entra a la tienda (los dos enlaces están en mi perfil).

#EsperanzaArcila #ArteHechoAMano #HechoEnColombia #Cajicá`,
  c3: `Para regalar algo que no se consigue en cualquier tienda: una figura de madera pintada a mano, con su certificado firmado.

Árbol de Navidad $127.500
Media Luna Navideña $127.500
Corazón $127.500
Santa Claus $150.000
Reno Rojo $150.000
Colibrí $150.000
León $150.000
Sirena $170.000

Si estás en Cajicá, Chía o Bogotá, te las entrego a domicilio el 23 o el 24 de diciembre. El domicilio se cobra aparte. Si estás en otra ciudad, te llegan en enero y sirven como regalo de Año Nuevo.

Escríbeme por WhatsApp y te cuento cuáles tengo listas, o entra a la tienda (los dos enlaces están en mi perfil).

#EsperanzaArcila #NavidadHechaAMano #HechoEnColombia #Cajicá`,
  h1: `Texto sobre la imagen: Solo 22 libretas. $45.000.
Pie de la historia: Llegan el 23 y te las aparto hoy.
Sticker de enlace: “Ver las libretas” (lleva a la categoría Páginas de Ensueño de la tienda).`,
  h2: `Texto sobre la imagen: El 23 y el 24, en Cajicá, Chía y Bogotá. Santa Claus, $150.000.
Pie de la historia: Entrego a domicilio (se cobra aparte). En otras ciudades llega en enero.
Sticker de enlace: “Ver las piezas” (lleva a la tienda).`,
  ad: `Texto principal: Una libreta que no se parece a ninguna. Cuatro portadas con mis pinturas: Árbol de Navidad, Colibrí, Delfín y Dinosaurio. 80 hojas, $45.000. Solo quedan 22. Las entrego a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá; en el resto del país llegan en enero. El domicilio se cobra aparte.
Titular: La libreta de $45.000
Botón: Enviar mensaje por WhatsApp
Públicos: remarketing (visitantes de la tienda, IG y FB en 365 días, quienes escribieron por WhatsApp) y frío pequeño (mujeres de 45 a 64 años en Bogotá, Chía y Cajicá, arte y decoración).`,
  msg: `Hola, [nombre]. Soy Esperanza Arcila. El 23 de diciembre me llegan mis libretas, con mis pinturas en la portada. Cuestan $45.000 y tengo solo 22. Si prefieres una figura de madera pintada a mano, te muestro tres con su precio. Las entrego a domicilio el 23 y 24 en Cajicá, Chía y Bogotá; en otras ciudades llegan en enero. El domicilio se cobra aparte. ¿Cuál te gusta más?`,
};
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const capBox = (id, title, text) => `<div class="capbox"><div class="caphead"><h4>${title}</h4><button class="copy" data-t="${id}" type="button">Copiar texto</button></div><pre id="${id}">${esc(text)}</pre></div>`;

/* =====================  PANTALLAS  ===================== */
const nav = [
  ['inicio', 'Inicio'], ['s0', 'Nuevo · Plan de esta semana'], ['s1', '1 · Dónde estamos'], ['s2', '2 · Libreta $45.000'], ['s3', '3 · Navidad con las piezas'],
  ['s4', '4 · Look and feel'], ['s5', '5 · Enero'], ['s6', '6 · Decisiones'], ['s7', '7 · Cierre'],
];

const head = (n, tag, h, lead, c) => `<div class="sechead" style="--c:${c}"><span class="stag"><i>${n}</i>${tag}</span><h2>${h}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;

const cover = `
<section class="pan cover" id="inicio" data-sec="inicio">
 <div class="wrap">
  <div class="cv-top"><img src="assets/logo-full.png" alt="Esperanza Arcila, arte que transforma" class="cv-logo"><span class="chip">Jueves 17 de diciembre · 3:30 p. m. · Meet</span></div>
  <h1>Dos campañas para<br>vender en diciembre,<br>y una para enero.</h1>
  <p class="lead">Comité de Esperanza Arcila, Diego Garzón y We Rock. Es un borrador para decidir hoy: nada se publica, se paga ni se envía sin el OK de Esperanza.</p>
  <div class="idx">
   ${nav.slice(1).map(([id, l], i) => `<a href="#${id}" class="idxc" style="--c:${['#9A6A12', '#0E8C7D', '#C42670', '#5C1F2E', '#7A3E9A', '#3E7CC0', '#C24A0A', '#0E8C7D'][i]}"><b>${l.split(' · ')[0]}</b><span>${l.split(' · ')[1]}</span></a>`).join('')}
  </div>
  <p class="small foot">Preparado por We Rock · Usa las flechas del teclado ← → para pasar de pantalla.</p>
 </div>
</section>`;

const s1 = `
<section class="pan" id="s1" data-sec="s1">
 <div class="wrap">
  ${head(1, 'Dónde estamos', 'Escribieron muchas personas.<br>Nadie compró por WhatsApp.', 'Esto dice el cierre de la pauta (Informe Nº 06, del 18 de noviembre al 17 de diciembre).', '#0E8C7D')}
  <div class="nums">
   <div class="num" style="--c:#0E8C7D"><b>102</b><span>personas escribieron por los anuncios</span><small>Del 18 de noviembre al 11 de diciembre</small></div>
   <div class="num" style="--c:#C42670"><b>0</b><span>ventas por WhatsApp</span><small>42 preguntaron cuánto costaba y ninguna recibió un precio escrito</small></div>
   <div class="num" style="--c:#C24A0A"><b>7 de 13</b><span>dijeron: “no era el momento”</span><small>Motivo 1 de la encuesta del 12 de diciembre</small></div>
   <div class="num" style="--c:#7A3E9A"><b>4 de 13</b><span>dijeron: el precio</span><small>Motivo 2. Nadie culpó al envío ni a la página</small></div>
   <div class="num" style="--c:#3E7CC0"><b>17 %</b><span>respondió al mensaje personal</span><small>17 de 101, con su nombre y en la voz de Esperanza</small></div>
  </div>
  <div class="lesson">
   <h3>La lección</h3>
   <ul>
    <li><b>El interés existe.</b> Muchas personas no estaban listas para comprar ese día. Se recuperan con un mensaje en una fecha con sentido, no con un descuento.</li>
    <li><b>Mandar el catálogo de 80 páginas sin precio no vende.</b> Cada respuesta debe llevar precio, una foto y una pregunta.</li>
    <li><b>El mensaje personal es lo más barato y lo que mejor funcionó.</b></li>
    <li><b>Falta una pieza de entrada con precio bajo.</b> De ahí sale la libreta de $45.000.</li>
   </ul>
  </div>
  <p class="note-line">Las 2 ventas de la página llegaron por entrada directa y por Google. No son resultado de los anuncios y no se cuentan como tal.</p>
 </div>
</section>`;


/* ---------- pantalla nueva del 17 dic: plan de esta semana (ver ESTRATEGIA-SEMANA-NAVIDAD.md) ---------- */
const FIG = [
  { n: 'Árbol de Navidad', f: 'pieza-arbol', p: 127500, g: 'A' }, { n: 'Media Luna Navideña', f: 'pieza-media-luna', p: 127500, g: 'A' },
  { n: 'Perro Sentado', f: 'pieza-perro-sentado', p: 190000, g: 'P' }, { n: 'Galgo', f: 'pieza-galgo', p: 190000, g: 'P' },
  { n: 'Elefante', f: 'pieza-elefante', p: 150000, g: 'E' }, { n: 'Elefante Multicolor', f: 'pieza-elefante-multicolor', p: 147500, g: 'E' },
];
const figCard = x => `<figure><div class="lam34"><img src="${F(x.f)}" alt="${x.n} pintado a mano en madera"></div><figcaption><b>${x.n}</b><span class="pr">${money(x.p)}</span></figcaption></figure>`;
const s0 = `
<section class="pan alt" id="s0" data-sec="s0">
 <div class="wrap">
  <div class="sechead" style="--c:#9A6A12"><span class="stag"><i>N</i>Actualización del 17 de diciembre · Plan de esta semana</span><h2>Esta noche sale la pauta<br>de las figuras de Navidad</h2><p class="lead"><b>Lo que decidió el comité:</b> la pauta sale <b>esta noche, jueves 17</b>, apenas Esperanza dé el OK; <b>$150.000 por 7 días</b> (unos $21.400 al día); perros contra elefantes se decide el <b>domingo 20 en la noche</b>; Papá Noel entra en Navidad; las libretas llegan el 23 y <b>ya hay 3 encargadas</b>. Las 24 libretas llegan el 23 a las 3 p. m.: ya no pueden ser lo que se pauta. Se mantiene la idea de Diego (precio visible, combos, pauta y remarketing a los 101), pero se muestran figuras pintadas a mano: “cada pieza la pinto yo a mano”. Las piezas de la pauta las escogió David y no dependen de inventario. Precios de la tienda en vivo, consultados hoy.</p></div>
  <div class="wk">
   <div class="card wkA">
    <span class="wkt">Campaña A · la principal</span>
    <h3>Navidad: un regalo pintado a mano por la artista, con entrega antes de Navidad. Árbol, Media Luna y Papá Noel</h3>
    <div class="figs2">${FIG.filter(x => x.g === 'A').map(figCard).join('')}</div>
    <ul class="ticks tight">
     <li><b>Video primero:</b> el anuncio principal es un video de Esperanza pintando; estas imágenes van como variantes de apoyo.</li>
     <li><b>Entrega a domicilio el 23 y 24</b> en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Fuera de la Sabana no se promete nada antes de Navidad.</li>
     <li><b>Cada pieza la pinta Esperanza a mano, con cupo de Navidad:</b> si hay más pedidos de los que alcanza a entregar el 24, la entrega pasa a enero y se dice en el chat antes de cobrar. En los anuncios: “Entrega a domicilio el 23 y 24” y “pedidos hasta el martes 22”.</li>
     <li><b>La libreta, solo como combo:</b> Árbol más libreta Árbol, $155.000 (por separado $172.500). La libreta llega el 23 por la tarde; si no alcanza, pasa a enero.</li>
     <li><b>Pedidos hasta el martes 22 a las 6 p. m.</b> para entregar el 23 y 24 (confirmado por Esperanza). El domicilio se cobra aparte.</li>
    </ul>
   </div>
   <div class="card wkB">
    <span class="wkt">Prueba B · perros contra elefantes</span>
    <h3>Dos conjuntos parejos: mismo presupuesto, mismo público, y en cada uno un video de Esperanza pintando con las imágenes de apoyo</h3>
    <div class="figs4">${FIG.filter(x => x.g !== 'A').map(figCard).join('')}</div>
    <div class="rule72"><b>Regla de decisión a las 72 horas</b> (sale esta noche, jueves 17, y se decide el domingo 20 en la noche): gana el conjunto con <b>menor costo por conversación de WhatsApp</b>. Si la diferencia es menor al 15 %, gana el que tenga más conversaciones. El otro se apaga y el ganador se lleva todo el presupuesto de la prueba hasta el 24.</div>
    <p class="small">Los elefantes cuestan unos $40.000 menos que los perros: la prueba mide qué animal, a su precio, hace escribir más barato. Esperanza anota además cuántas conversaciones terminan en venta. Perros y elefantes comparten el cupo de Navidad: si se pasa, la entrega es en enero.</p>
   </div>
  </div>
  <div class="grid2 wk2">
   <div class="card">
    <h3>Pauta en Meta · propuesta, decide Esperanza</h3>
    <p><b>Video primero:</b> en cada conjunto (Navidad, perros, elefantes) el anuncio principal es un video de Esperanza pintando, en 4:5 y 9:16; las imágenes estáticas van como variantes y Meta reparte entre ellas. La prueba se mide por conjunto, no por anuncio.</p>
    <p>Objetivo: conversaciones de WhatsApp. Público frío: mujeres de 45 a 64 años en Bogotá, Chía y Cajicá, arte y decoración (el mismo para A y para B). Remarketing: quienes escribieron, visitaron la tienda o interactuaron en 365 días. Todos con la zona cerrada a Colombia (abajo): ya llegó una consulta desde Ecuador. Y un mensaje personal a cada uno de los 101, gratis.</p>
    <table class="mini"><tbody>
     <tr><td>Campaña A, Navidad con Papá Noel, al día (17 al 22)</td><td>$10.000</td></tr>
     <tr><td>Prueba B, al día: $4.000 por conjunto; desde el domingo 20 en la noche, todo al ganador</td><td>$8.000</td></tr>
     <tr><td>Remarketing (N1, N4, N6 y N7), al día</td><td>$3.400</td></tr>
     <tr><td>Miércoles 23: solo el ganador, con “entrega en enero”</td><td>$21.400</td></tr>
     <tr class="tot"><td>Total, jueves 17 a miércoles 23 (unos $21.400 al día)</td><td>$149.800</td></tr>
    </tbody></table>
    <p class="small">Navidad se apaga el martes 22 a las 6 p. m., la hora límite de pedidos que dicen los anuncios. Si Esperanza no quiere el día 23, se cierra todo el 22 y sobran unos $21.400. Con $4.000 por lado, la prueba del domingo es una señal, no una certeza. Hay que revisar el límite de gasto de la cuenta ($407.000). Las ventas de la página web no se cuentan como retorno de la pauta.</p>
   </div>
   <div class="card">
    <h3>Preguntas para hoy</h3>
    <ol class="qs">
     <li>¿Cuántos días tarda en pintar cada figura?</li>
     <li>¿Cuántas alcanza a pintar antes del 24? Ese es el cupo de Navidad.</li>
     <li>Con eso, ¿cuál es la fecha límite de pedido?</li>
     <li>¿Pide anticipo, y de cuánto?</li>
    </ol>
   </div>
  </div>
  <div class="card seg">
   <span class="wkt">Decisión del comité, 3:55 p. m.</span>
   <h3>Segmentación: solo Colombia, para que no entren personas de afuera</h3>
   <p>Ya llegó una consulta desde Ecuador, y la entrega a domicilio es solo en Cajicá, Chía y Bogotá.</p>
   <ul class="ticks tight">
    <li><b>Ubicación:</b> solo la zona de entrega, Cajicá y Chía con un pin y radio, y Bogotá con un pin y radio que cubra la ciudad. Se revisa el mapa antes de publicar: nada se sale de la Sabana. Vale para Navidad, perros, elefantes y remarketing.</li>
    <li><b>“Personas que viven en esta ubicación”:</b> Meta la quitó en 2023; hoy solo existe “viven o estuvieron recientemente”. Si esta noche aparece, se escoge. Si no, el cierre lo hacen la zona pequeña, el idioma y el +57.</li>
    <li><b>Perros contra elefantes:</b> el mismo público en los dos conjuntos. Se arma uno, se duplica y solo cambian los anuncios.</li>
    <li><b>Idioma español y Advantage+ sin salir de Colombia:</b> en Advantage+ audience, la ubicación y el idioma van en “Controles del público”, que son límites fijos; edad máxima, sexo e intereses son solo sugerencias. Así Meta amplía solo dentro de la zona. Si aparece “Llegar a más personas con probabilidad de responder”, se deja apagado.</li>
    <li class="flagli"><b>En el chat:</b> antes de cotizar o cobrar, revisar que el número empiece por +57. Si no, se responde con amabilidad que la entrega es solo en Cajicá, Chía y Bogotá. Lo mismo si se usa formulario.</li>
   </ul>
  </div>
  <p class="note-line">Anuncios listos para revisar: 11 conceptos en 4:5, 1:1 y 9:16 (33 piezas, Navidad rehecha con Papá Noel y el trío), en anuncios-libreta-dic-2026/ronda-2-navidad-perros-elefantes. Estrategia completa en ESTRATEGIA-SEMANA-NAVIDAD.md.</p>
 </div>
</section>`;

const comboRows = COMBOS.map(c => `
<tr><td data-l="Combo"><div class="pairth"><span class="th"><img src="${F(c.lib)}" alt="Libreta ${c.n}"></span><span class="th"><img src="${F(c.fig)}" alt="${c.figN}"></span></div><b class="cname">${c.n}</b></td>
<td data-l="Libreta">${money(45000)}</td><td data-l="Figura hermana">${money(c.figP)}<small>${c.figN}</small></td>
<td data-l="Suma">${money(c.suma)}</td><td data-l="Con 10 % menos">${money(c.diez)}</td><td data-l="Para comunicar" class="com">${money(c.com)}</td></tr>`).join('');

const s2a = `
<section class="pan alt" id="s2" data-sec="s2">
 <div class="wrap">
  ${head(2, 'Campaña 1', 'La libreta de $45.000', 'Lo que pidió Diego: un producto de entrada, con el precio bien claro, para quien no se había decidido. Se vende primero a las 101 personas que ya conocen a Esperanza.', '#C42670')}
  <div class="grid2 anchor">
   <div>
    <div class="bigprice"><span>$45.000</span><small>cada libreta, estándar, sin personalizar</small></div>
    <ul class="ticks">
     <li>80 hojas, 19 × 14 cm, portada plastificada.</li>
     <li>Cuatro diseños: Árbol de Navidad, Colibrí, Delfín y Dinosaurio. El primero que se muestra es el del Árbol de Navidad.</li>
     <li>Responde al motivo 2 (el precio) y, con fecha de entrega, al motivo 1 (“no era el momento”): regalo de Año Nuevo y agenda 2027.</li>
     <li>Se anuncia “hasta agotar existencias”. Cuando se acaben, se abre lista para enero.</li>
    </ul>
    <p class="flag">Esperanza confirma que $45.000 es el precio único de esta tanda de 24 (la tienda tiene libretas en $45.000 y en $55.000 según las hojas).</p>
   </div>
   <div class="four">
    ${LIBRETAS.map(l => `<figure><div class="lam34"><img src="${F(l.f)}" alt="Libreta ${l.n}"></div><figcaption><b>${l.n}</b>${l.frase}</figcaption></figure>`).join('')}
   </div>
  </div>
 </div>
</section>`;

const s2b = `
<section class="pan" id="s2b" data-sec="s2">
 <div class="wrap">
  <div class="sechead" style="--c:#C42670"><span class="stag"><i>2</i>Campaña 1 · Combos</span><h2>Libreta y figura hermana,<br>con el 10 % menos</h2><p class="lead">La idea de Esperanza: cada libreta tiene una figura de madera hermana. Se pueden llevar juntas, o cada una por separado.</p></div>
  <table class="combos"><thead><tr><th>Combo</th><th>Libreta</th><th>Figura hermana</th><th>Suma</th><th>Con 10 % menos</th><th>Para comunicar</th></tr></thead><tbody>${comboRows}</tbody></table>
  <p class="small tnote">Los valores salen de los precios de la tienda. Los precios redondos de la última columna son una propuesta de We Rock (redondeados hacia abajo, a favor de quien compra): decide Esperanza. Los precios de las obras no se tocan.</p>
 </div>
</section>`;

const s2c = `
<section class="pan alt" id="s2c" data-sec="s2">
 <div class="wrap">
  <div class="sechead" style="--c:#C42670"><span class="stag"><i>2</i>Campaña 1 · Disponibilidad</span><h2>Lo que de verdad hay,<br>y cuándo llega</h2><p class="lead">La semana de decisión de regalos ya no alcanza para envíos nacionales. Sí alcanza para entregar a domicilio en la Sabana.</p></div>
  <div class="stock">
   <div><b>24</b><span>libretas encargadas</span><small>4 diseños, 6 de cada uno</small></div>
   <div><b>21</b><span>disponibles</span><small>ya hay 3 encargadas</small></div>
   <div class="hot"><b>23 dic</b><span>llegan a las 3 p. m.</span><small>miércoles</small></div>
  </div>
  <div class="delivery">
   <div class="dl" style="--c:#0E8C7D"><h3>Entrega a domicilio</h3><p><b>23 y 24 de diciembre</b><br>Cajicá, Chía y Bogotá<br>El domicilio se cobra aparte</p></div>
   <div class="dl" style="--c:#C24A0A"><h3>Resto del país</h3><p>Salen el 26 y el 28 de diciembre.<br><b>Llegan la primera semana de enero.</b></p></div>
  </div>
  <p class="honest"><b>Regla de honestidad:</b> desde el primer mensaje se dice la fecha real. Fuera de la Sabana, nunca se promete antes del 24: se vende como regalo de Año Nuevo y agenda 2027.</p>
 </div>
</section>`;

const cal1 = [
  ['Jue 17', 'Hoy', 'Comité: se aprueban oferta, precios de combo, textos y presupuesto. Se decide quién responde los chats y en qué horario.', 'Esperanza, Diego, David'],
  ['Vie 18', 'Tienda y respuestas', 'Tienda lista: 4 productos “Combo” con su precio y nota de entrega en las libretas. Respuestas rápidas de WhatsApp Business con precio, foto y enlace de pago. Sale el Nº 13 de la parrilla (7 p. m.).', 'We Rock (Desarrollo) y Esperanza'],
  ['Vie 18 y sáb 19', 'Mensajes a los 101', 'Mensaje personal con su nombre, en tandas de 30. Primero quienes dijeron “no era el momento” y quienes preguntaron precio.', 'Esperanza envía, We Rock deja los textos'],
  ['Jue 17', 'Pauta encendida esta noche', 'Siete días, hasta el miércoles 23, $150.000. Objetivo: mensajes de WhatsApp. La prueba perros contra elefantes se decide el domingo 20 en la noche.', 'We Rock, con el OK de Esperanza'],
  ['Lun 21', 'Parrilla', 'Sale el Nº 14 (la carta). Las historias siguen todos los días.', 'We Rock'],
  ['Mar 22', 'Un solo recordatorio', 'A quienes no respondieron. Uno solo, sin insistir.', 'Esperanza'],
  ['Mié 23', 'Llegan las libretas', 'A las 3 p. m. Foto real de las 4 libretas y de cada combo ese mismo día. Primeras entregas a domicilio.', 'Esperanza (foto y entrega), We Rock (diseño)'],
  ['Jue 24', 'Última entrega', 'Entregas a domicilio en Cajicá, Chía y Bogotá. El 25 sale el Nº 15, Feliz Navidad, sin venta.', 'Esperanza'],
  ['26 al 31', 'Segunda ola', 'Mensaje de Año Nuevo y “últimas unidades”. Envíos nacionales salen el 26 y el 28.', 'Esperanza y We Rock'],
  ['Jue 31', 'Cierre y conteo', 'Cuántas libretas se vendieron, cuántas en combo, de dónde llegó cada venta.', 'We Rock'],
];
const s2d = `
<section class="pan" id="s2d" data-sec="s2">
 <div class="wrap">
  <div class="sechead" style="--c:#C42670"><span class="stag"><i>2</i>Campaña 1 · Calendario</span><h2>Del 17 al 31 de diciembre</h2><p class="lead">Meta: vender las 22 libretas antes del 31, al menos 4 de ellas en combo. Meta secundaria: 25 respuestas de los 101 y 10 conversaciones con pieza elegida. Son metas de prueba, no promesas.</p></div>
  <ol class="cal two">
   ${cal1.map(([d, t, x, w]) => `<li><span class="date">${d}</span><div><b>${t}</b><p>${x}</p><em>${w}</em></div></li>`).join('')}
  </ol>
 </div>
</section>`;

const s2e = `
<section class="pan alt" id="s2e" data-sec="s2">
 <div class="wrap">
  <div class="sechead" style="--c:#C42670"><span class="stag"><i>2</i>Campaña 1 · Pauta y atención</span><h2>$150.000 por 7 días,<br>y una respuesta que vende</h2></div>
  <div class="grid2">
   <div class="card">
    <h3>Pauta sugerida antes del comité · la división aprobada está en «Plan de esta semana»</h3>
    <div class="split"><div><b>$100.000</b><span>Remarketing</span><small>Quienes visitaron la tienda, quienes interactuaron en Instagram o Facebook en 365 días y quienes escribieron por WhatsApp</small></div><div><b>$50.000</b><span>Público frío, pequeño</span><small>Mujeres de 45 a 64 años en Bogotá, Chía y Cajicá, con intereses de arte y decoración. Facebook primero</small></div></div>
    <p>Unos $21.400 al día en total. Objetivo: mensajes de WhatsApp.</p>
    <p class="flag x">Hay que subir el límite de gasto de la cuenta de anuncios (hoy $407.000). Falta decidir quién lo sube. La plata de la pauta es de Esperanza y no está incluida en el fee de We Rock.</p>
   </div>
   <div class="card">
    <h3>Proceso comercial · lo que pidió Diego revisar</h3>
    <div class="chat">
     <div class="bub in">Hola, ¿cuánto vale la libreta del árbol?</div>
     <div class="bub out"><img src="${F('libreta-arbol')}" alt="Foto de la libreta Árbol de Navidad"><span><b class="t1">Precio.</b> La libreta del Árbol de Navidad vale $45.000. Tiene 80 hojas y mide 19 × 14 cm. <b class="t2">Foto</b> arriba. <b class="t3">Pregunta:</b> ¿te la aparto?</span></div>
    </div>
    <ul class="ticks tight">
     <li>Cada respuesta lleva <b>precio, una foto y una pregunta</b>. Nunca solo el catálogo.</li>
     <li>Cierre con enlace de pago de Wompi o transferencia. Pedido anotado a mano en la tienda hasta que Esperanza pegue la dirección de eventos en su panel de Wompi.</li>
     <li>Cada conversación queda en el Excel de leads: respondió, pieza elegida, pagó, enviado.</li>
     <li>Horario: lo decide Esperanza hoy. Propuesta anterior: 8 a 9 a. m., 12 a 1 p. m. y 7 a 8 p. m., con máximo 2 horas sin responder.</li>
    </ul>
   </div>
  </div>
 </div>
</section>`;

const pieceCards = PIEZAS.map(p => `<figure><div class="lam34"><img src="${F(p.f)}" alt="${p.n} pintado a mano en madera"></div><figcaption><b>${p.n}</b><span class="pr">${money(p.p)}</span></figcaption></figure>`).join('');
const s3a = `
<section class="pan" id="s3" data-sec="s3">
 <div class="wrap">
  ${head(3, 'Campaña 2', 'Navidad con las piezas', 'Propuesta de We Rock para la “campaña con las piezas” que pidió Esperanza: las figuras de madera con su precio oficial, como regalo de Navidad y de Año Nuevo. Es la venta de verdad; la libreta es la puerta de entrada.', '#5C1F2E')}
  <div class="eight">${pieceCards}</div>
  <p class="small tnote">Ocho piezas de la tienda, con el precio oficial, sin redondear. Cuatro son de Navidad (Árbol, Santa Claus, Reno Rojo, Media Luna) y cuatro son regalos para cualquier fecha (Corazón, Colibrí, León, Sirena).</p>
  <p class="flag">Esperanza dice cuáles de estas piezas tiene hechas hoy. Solo se anuncian las que pueda entregar el 23 o 24; las demás salen con fecha de enero.</p>
 </div>
</section>`;

const s3b = `
<section class="pan alt" id="s3b" data-sec="s3">
 <div class="wrap">
  <div class="sechead" style="--c:#5C1F2E"><span class="stag"><i>3</i>Campaña 2 · El mensaje</span><h2>Urgencia, pero honesta</h2><p class="lead">Fecha límite real y una sola promesa que se puede cumplir.</p></div>
  <div class="grid2">
   <div class="card">
    <h3>Lo que se dice</h3>
    <ul class="ticks tight">
     <li><b>En Cajicá, Chía y Bogotá:</b> entrega a domicilio el 23 y el 24 de diciembre. El domicilio se cobra aparte.</li>
     <li><b>En el resto del país:</b> los envíos llegan en enero. Se ofrecen como regalo de Año Nuevo.</li>
     <li>La figura se pinta a mano: si no está lista, se dice la fecha exacta antes de que la persona pague.</li>
     <li>Nunca se promete llegada antes de Navidad fuera de la Sabana. Los anuncios de Navidad solo se muestran en Cajicá, Chía y Bogotá; desde el 25 el mensaje pasa a Año Nuevo.</li>
     <li><b>Fecha límite para pedir con entrega el 23 o 24:</b> martes 22 a las 6 p. m. (confirmado por Esperanza).</li>
    </ul>
   </div>
   <div class="card">
    <h3>Mensaje personal a los 101 (borrador)</h3>
    <div class="msgcard">${esc(CAP.msg)}</div>
    <p class="small">Un solo mensaje por persona: lleva la libreta de $45.000 y una segunda línea con tres figuras y su precio. Así nadie recibe dos campañas. Los nombres se completan uno a uno y Esperanza revisa el texto antes de enviarlo.</p>
   </div>
  </div>
 </div>
</section>`;

const cal2 = [
  ['Jue 17', 'Aprobar las 8 piezas, sus precios y cuáles están listas.'],
  ['Vie 18', 'Tienda y respuestas rápidas con las piezas. Primera historia. Tandas 1 y 2 de mensajes personales (30 y 30).'],
  ['Sáb 19', 'Sale la pauta: remarketing con el carrusel de las piezas. Tandas 3 y 4 de mensajes (30 y 11). Historia.'],
  ['Dom 20', 'Historia con una pieza y su precio.'],
  ['Lun 21', 'Historia. Sale el Nº 14 de la parrilla.'],
  ['Mar 22', 'Un solo recordatorio. Último día para pedir con entrega a domicilio: hasta las 6 p. m.'],
  ['Mié 23', 'Fotos reales con las libretas. Primeras entregas. Historia: “hoy llegaron”.'],
  ['Jue 24', 'Última entrega a domicilio. Historia de Nochebuena sin precio, con el WhatsApp.'],
  ['25 al 31', 'El mensaje pasa a “regalo de Año Nuevo, llega en enero”. Sin historias diarias: dos o tres por semana.'],
];
const s3c = `
<section class="pan" id="s3c" data-sec="s3">
 <div class="wrap">
  <div class="sechead" style="--c:#5C1F2E"><span class="stag"><i>3</i>Campaña 2 · Calendario y presupuesto</span><h2>Historias diarias del 18 al 24,<br>dentro del mismo tope</h2></div>
  <div class="grid2">
   <ol class="cal compact">${cal2.map(([d, x]) => `<li><span class="date">${d}</span><div><p>${x}</p></div></li>`).join('')}</ol>
   <div>
    <div class="card">
     <h3>Presupuesto · el mismo tope de $150.000</h3>
     <table class="mini"><tbody>
      <tr><td>Remarketing, anuncio de la libreta</td><td>$50.000</td></tr>
      <tr><td>Remarketing, anuncio de las piezas</td><td>$50.000</td></tr>
      <tr><td>Público frío pequeño (libreta, la puerta de entrada)</td><td>$50.000</td></tr>
      <tr class="tot"><td>Total, 19 al 25 de diciembre</td><td>$150.000</td></tr>
     </tbody></table>
     <p>Las dos campañas comparten pauta, mensajes e historias. Costo extra de tecnología: cero.</p>
     <p><b>Si Esperanza quiere empujar más las piezas:</b> sumar $100.000 (total $250.000), todos al anuncio de las piezas en Cajicá, Chía y Bogotá. Solo si la pieza elegida está lista para el 23 o 24.</p>
    </div>
    <div class="card">
     <h3>Cómo se mide</h3>
     <p>Meta de prueba: 10 conversaciones con pieza elegida y al menos 3 piezas vendidas hasta el 31 de diciembre. Cada venta se anota con su origen (mensaje personal, pauta, entrada directa). Las ventas de la página no se cuentan como retorno de la pauta.</p>
    </div>
   </div>
  </div>
 </div>
</section>`;

const lookHead = (sub) => `<div class="sechead" style="--c:#7A3E9A"><span class="stag"><i>4</i>Look and feel</span>${sub}</div>`;
const mkRow = (arr, cls = '') => `<div class="mk-row ${cls}">${arr.join('')}</div>`;
const s4a = `
<section class="pan alt" id="s4" data-sec="s4">
 <div class="wrap">
  ${lookHead('<h2>Así se ve: carrusel<br>“4 libretas, $45.000”</h2><p class="lead">Mismo sistema de la parrilla: banda de precio, fotos completas y la tipografía de Esperanza. Toca una pieza para verla grande.</p>')}
  ${mkRow(m1)}
  <p class="meta">4 láminas de 1080 × 1350 (4:5) · Instagram y Facebook · portada: Libreta Árbol de Navidad</p>
  ${capBox('c1', 'Caption, en la voz de Esperanza', CAP.c1)}
 </div>
</section>`;
const s4b = `
<section class="pan" id="s4b" data-sec="s4">
 <div class="wrap">
  ${lookHead('<h2>Carrusel “Juntas, menos”</h2><p class="lead">Los cuatro combos, con el precio de la suma tachado y el precio de combo grande.</p>')}
  ${mkRow(m2)}
  <p class="meta">5 láminas de 1080 × 1350 (4:5) · portada y un combo por lámina</p>
  ${capBox('c2', 'Caption, en la voz de Esperanza', CAP.c2)}
 </div>
</section>`;
const s4c = `
<section class="pan alt" id="s4c" data-sec="s4">
 <div class="wrap">
  ${lookHead('<h2>Carrusel de Navidad<br>con las piezas</h2><p class="lead">Ocho piezas, precio oficial en cada una y la fecha de entrega a la vista.</p>')}
  ${mkRow(m3)}
  <p class="meta">5 láminas de 1080 × 1350 (4:5) · fotos de la sesión de producto, completas (3:4)</p>
  ${capBox('c3', 'Caption, en la voz de Esperanza', CAP.c3)}
 </div>
</section>`;
const s4d = `
<section class="pan" id="s4d" data-sec="s4">
 <div class="wrap">
  ${lookHead('<h2>Dos historias con<br>sticker de enlace</h2><p class="lead">Texto dentro de la zona segura y el sticker donde Instagram deja tocar.</p>')}
  <div class="stories">
   <div>${m4[0]}${capBox('h1', 'Texto de la historia 1', CAP.h1)}</div>
   <div>${m4[1]}${capBox('h2', 'Texto de la historia 2', CAP.h2)}</div>
  </div>
  <p class="meta">2 historias de 1080 × 1920 (9:16). En la campaña son 7 (del 18 al 24); estas dos muestran el estilo.</p>
 </div>
</section>`;
const s4e = `
<section class="pan alt" id="s4e" data-sec="s4">
 <div class="wrap">
  ${lookHead('<h2>Anuncio 4:5 con video<br>de 15 segundos</h2><p class="lead">“Una libreta que no se parece a ninguna. $45.000.” Con cortes de Esperanza pintando y sin libretas personalizadas en pantalla.</p>')}
  <div class="adwrap">
   <div class="adm">${ad}</div>
   <div>
    <h3 class="sbt">Guion cuadro por cuadro</h3>
    <div class="sb">${sb.map(([t, d, f]) => `<figure>${f}<figcaption><b>${t}</b>${d}</figcaption></figure>`).join('')}</div>
   </div>
  </div>
  ${capBox('ad', 'Textos del anuncio', CAP.ad)}
 </div>
</section>`;

const s5 = `
<section class="pan" id="s5" data-sec="s5">
 <div class="wrap">
  ${head(5, 'Enero', 'Un año por escribir:<br>A o B, solo si diciembre muestra algo', 'Fase 2, del lunes 4 al domingo 31 de enero. Se decide con lo que enseñe diciembre.', '#3E7CC0')}
  <div class="fase2">
   <ul class="ticks tight">
    <li>El 23 de diciembre Esperanza ve la calidad de las libretas y decide la segunda tanda: 24 o 48, según lo vendido (la producción tarda unos 7 días hábiles).</li>
    <li>Se adelanta la pieza de libretas de la parrilla (Nº 26) al 4 de enero y se suman los combos a los Nº 20 y 23.</li>
    <li>Pauta de enero solo si diciembre da un costo por chat menor a $2.500 y al menos 1 venta por cada 15 chats.</li>
   </ul>
  </div>
  <table class="ab"><thead><tr><th></th><th class="ca">Opción A · Volver a hablarle a quienes ya escribieron <em>recomendada</em></th><th class="cb">Opción B · Campaña nueva con piezas con precio, para público nuevo</th></tr></thead><tbody>
   <tr><th>La idea</th><td>Los 101 contactos ya conocen a Esperanza. Se les escribe una por una, con su nombre, una pieza con precio y una oferta de enero.</td><td>Mostrar piezas con foto y precio desde el primer anuncio a mujeres de 45 años o más que buscan un regalo, y llevarlas a la tienda.</td></tr>
   <tr><th>Pauta</th><td><b>$0 a $80.000</b> de remarketing en dos semanas</td><td><b>$350.000 sugerido</b> en dos semanas (unos $25.000 al día)</td></tr>
   <tr><th>Metas de prueba</th><td>Escribir a los 101 en 2 semanas; al menos 25 respuestas; 10 conversaciones con pieza elegida; al menos 3 ventas con su origen anotado</td><td>3.000 visitas a la tienda; 100 piezas al carrito; al menos 3 compras medidas aparte de Google y entrada directa. Si con la mitad del presupuesto no hay carritos, se pausa</td></tr>
   <tr><th>Qué pide a Esperanza</th><td>Tiempo para escribir y responder el mismo día; confirmar precio y existencias de libretas</td><td>Presupuesto, capacidad de producir los pedidos (5 a 8 días hábiles más envío) y atender chats con precio y foto</td></tr>
   <tr><th>Riesgo</th><td>Pocas respuestas</td><td>Repetir el resultado de diciembre si no cambia la atención de los chats</td></tr>
   <tr><th>Qué se aprende</th><td>Si el seguimiento personal vende</td><td>Si las piezas con precio venden a público frío</td></tr>
  </tbody></table>
  <p class="reco"><b>Recomendación de We Rock:</b> empezar por la A. Cuesta casi nada, se apoya en lo que ya funcionó y corrige el error de diciembre (responder sin precio). La B se activa después, cuando el cierre de la A diga si la atención ya funciona. Las dos juntas solo si Esperanza confirma presupuesto y capacidad.</p>
 </div>
</section>`;

const dec = [
  ['¿Se aprueba la libreta de $45.000 como puerta de entrada, y los combos de libreta y figura con el 10 % menos?', 'Sí. Solo libretas estándar, sin personalizar. Se mantiene la regla de no personalizadas.', 'Esperanza y Diego'],
  ['¿Cuánto se invierte en pauta del 19 al 25 de diciembre, y quién sube el límite de gasto de la cuenta?', '$150.000 en total: $100.000 de remarketing y $50.000 para público frío. Falta decidir quién sube el límite, hoy en $407.000.', 'Esperanza'],
  ['¿Se les escribe a los 101 contactos este viernes 18, aunque las libretas lleguen el 23?', 'Sí, con la fecha de entrega honesta desde el primer mensaje.', 'Esperanza y Diego'],
  ['¿Qué precios de combo se comunican?', '$155.000, $175.000, $193.000 y $193.000. Ya traen el 10 % menos, redondeado hacia abajo.', 'Esperanza'],
  ['¿Quién responde los chats y en qué horario?', 'Esperanza responde con textos listos que deja We Rock, en tres franjas (8 a 9 a. m., 12 a 1 p. m. y 7 a 8 p. m.), máximo 2 horas sin responder. O autoriza que se responda por ella.', 'Esperanza, con consejo de Diego'],
];
const qE = {
  'Libretas y producción': [
    '¿Cuál es el plazo real de las libretas? ¿Llegan completas el 23 de diciembre a las 3 p. m. o puede haber retraso?',
    '¿Cuántas libretas quedan sin vender hoy y a qué precio se ofrecen? Hoy el precio de tienda es $45.000 y $55.000 según el tipo: ¿se mantiene para esta tanda?',
    'Si se agotan, ¿se encarga más o no? ¿Cuánto tarda una segunda tanda?',
    '¿Cuántas piezas pintadas a mano alcanza a producir en enero por semana? ¿Se trabaja entre el 24 de diciembre y el 6 de enero?',
    '¿Cuánto tiempo se necesita hoy para un pedido de pieza nueva? ¿Se mantienen los 5 a 8 días hábiles?'],
  'Pauta y presupuesto': [
    '¿Cuánto se quiere invertir en pauta en enero? Un rango sirve: ninguno, hasta $100.000, hasta $400.000.',
    '¿Se prefiere gastar en volver a hablarle a quienes ya escribieron o en llegar a personas nuevas?'],
  'Atención de chats': [
    '¿Cómo se quieren atender los chats en enero? ¿Responde Esperanza o prefiere respuestas listas para copiar?',
    '¿En qué horarios se puede responder? (La propuesta anterior fue 8 a 9 a. m., 12 a 1 p. m. y 7 a 8 p. m., máximo 2 horas sin responder.)',
    '¿Los audios se pueden escuchar y responder por escrito con precio y foto?',
    '¿Ya se respondió a las clientas que esperaban respuesta (una pidió ver productos, otra iba a hacer un pedido, una periodista quiere entrevistar a Esperanza)?'],
  'Ventas': [
    '¿Cuánto fueron las 2 libretas que vendió Esperanza? ¿El León del 6 de diciembre es un pedido aparte o es el mismo de la página?',
    '¿Alguna empresa pidió cotización de regalos para su equipo?'],
  'Wompi': [
    '¿Ya se pegó la dirección de eventos en el panel de Wompi? Sin eso la tienda no recibe el aviso de pago.'],
};
const qD = [
  'De lo que vio en el informe, ¿qué cambiaría del proceso comercial? ¿Qué llamadas o mensajes personalizados le parecen más útiles?',
  '¿Qué precio de entrada le parece correcto para quien dijo “no tengo los recursos” (una pieza bajo $80.000)?',
  '¿Recomienda pautar en enero o primero reactivar a quienes ya escribieron?',
  '¿Qué presupuesto de pauta aconseja para un mes con pocas ventas confirmadas por pauta?',
  '¿Quién del lado de Esperanza hace el seguimiento a los chats durante la semana: ella, él o un tercero?',
  '¿Qué indicador quiere ver cada semana para decidir si se sigue o se frena (ventas, mensajes con precio enviado, respuestas)?'];
let qn = 0;
const qList = (arr) => `<ol start="${qn + 1}">${arr.map(q => { qn++; return `<li>${q}</li>`; }).join('')}</ol>`;
const acc = `
<div class="accs">
 <details><summary>Preguntas para Esperanza <em>14 preguntas</em></summary><div class="accb">${Object.entries(qE).map(([k, v]) => `<h4>${k}</h4>${qList(v)}`).join('')}</div></details>
 <details><summary>Preguntas para Diego Garzón <em>6 preguntas</em></summary><div class="accb">${(qn = 0, qList(qD))}</div></details>
</div>`;

const s6 = `
<section class="pan alt" id="s6" data-sec="s6">
 <div class="wrap">
  ${head(6, 'Lo que decidimos hoy', 'Cinco preguntas,<br>una recomendación para cada una', '', '#C24A0A')}
  <div class="decs">
   ${dec.map(([q, r, w], i) => `<div class="dec"><span class="dn">${i + 1}</span><div class="dq"><h3>${q}</h3><span class="who">Decide: ${w}</span></div><div class="dr"><b>Recomienda We Rock</b>${r}</div><div class="dok" aria-hidden="true"></div></div>`).join('')}
   <div class="dec extra"><span class="dn">+</span><div class="dq"><h3>¿Se suma también la Navidad con las piezas (Campaña 2), dentro del mismo tope de pauta?</h3><span class="who">Decide: Esperanza y Diego</span></div><div class="dr"><b>Recomienda We Rock</b>Sí, solo con las piezas que Esperanza tenga listas para el 23 o 24. Si no, se cambia por Año Nuevo con fecha de enero.</div><div class="dok" aria-hidden="true"></div></div>
  </div>
  <h3 class="accT">Las demás preguntas del comité</h3>
  ${acc}
 </div>
</section>`;

const steps = [
  ['Jue 17 de diciembre', 'Se registran las decisiones y las tareas en Asana.', 'David (We Rock)'],
  ['Esta semana', 'Pegar la dirección de eventos en el panel de Wompi. Sin esto la tienda no avisa los pagos.', 'Esperanza'],
  ['Vie 18 de diciembre', 'Tienda lista (4 combos, notas de entrega) y respuestas rápidas con precio, foto y enlace de pago.', 'We Rock (Desarrollo), Esperanza las activa'],
  ['Vie 18 y sáb 19', 'Mensajes personales a los 101 contactos, en 4 tandas.', 'Esperanza envía, We Rock deja los textos'],
  ['Jue 17 de diciembre, en la noche', 'Pauta encendida por 7 días ($150.000, aprobado en el comité) con el OK de Esperanza. La prueba se decide el domingo 20 en la noche.', 'We Rock, con OK de Esperanza'],
  ['Mar 22 de diciembre', 'Un solo recordatorio a quienes no respondieron.', 'Esperanza'],
  ['Mié 23 de diciembre', 'Llegan las libretas a las 3 p. m. Fotos reales, entregas a domicilio y decisión de la segunda tanda.', 'Esperanza (foto, entrega, tanda), We Rock (diseño)'],
  ['Jue 31 de diciembre', 'Cierre y conteo: ventas, combos, origen de cada venta. Informe corto.', 'We Rock'],
];
const s7 = `
<section class="pan" id="s7" data-sec="s7">
 <div class="wrap">
  ${head(7, 'Cierre', 'Próximos pasos,<br>con fecha y responsable', 'Lo que queda escrito hoy. Las fechas dependen de las decisiones de la pantalla anterior.', '#0E8C7D')}
  <table class="steps"><thead><tr><th>Cuándo</th><th>Qué</th><th>Quién</th></tr></thead><tbody>${steps.map(([d, w, q]) => `<tr><td data-l="Cuándo"><b>${d}</b></td><td data-l="Qué">${w}</td><td data-l="Quién">${q}</td></tr>`).join('')}</tbody></table>
  <p class="close">Gracias, Esperanza y Diego. Con cada decisión se actualiza el calendario y se avisa por el mismo canal de siempre.</p>
  <p class="small foot">Preparado por We Rock · Borrador del 17 de diciembre de 2026 · Fuentes: Informe Nº 06, estrategia de marketing 17 dic a 31 ene, propuesta de enero, precios vigentes de la tienda.</p>
 </div>
</section>`;

/* =====================  CSS  ===================== */
const CSS = `
@font-face{font-family:Fraunces;src:url(assets/fonts/Fraunces.ttf) format('truetype');font-weight:100 900;font-style:normal;font-display:swap}
@font-face{font-family:Fraunces;src:url(assets/fonts/Fraunces-Italic.ttf) format('truetype');font-weight:100 900;font-style:italic;font-display:swap}
@font-face{font-family:Manrope;src:url(assets/fonts/Manrope.ttf) format('truetype');font-weight:200 800;font-display:swap}
:root{--cream:#FBF6EE;--paper:#F4EBDD;--line:#E2D4BF;--ink:#2B1D17;--ink2:#4A3A31;--muted:#6B5A50;--white:#FFFDF9;
 --teal:#1FA898;--tealD:#0E7C70;--pink:#E8418A;--orange:#F06A1E;--purple:#7A3E9A;--yellow:#F2B11B;--wine:#5C1F2E;--blue:#3E7CC0;
 --serif:"Fraunces",Georgia,serif;--sans:"Manrope",system-ui,sans-serif;--nav:64px}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{background:var(--cream);color:var(--ink);font:500 20px/1.55 var(--sans);overflow-x:hidden}
img{max-width:100%;display:block}
h1,h2,h3,h4{font-family:var(--serif);font-weight:600;font-variation-settings:"SOFT" 100,"WONK" 1;letter-spacing:-.012em;text-wrap:balance}
h1{font-size:clamp(38px,5vw,72px);line-height:1}
h2{font-size:clamp(32px,3.9vw,54px);line-height:1.04;color:var(--c,var(--ink))}
h3{font-size:clamp(24px,2.2vw,30px);line-height:1.15}
h4{font-size:22px;line-height:1.2}
b{font-weight:800}
.small{font-size:18px;color:var(--muted)}
.wrap{max-width:1240px;margin:0 auto;width:100%}
/* barra de navegación */
.nav{position:fixed;inset:0 0 auto 0;height:var(--nav);z-index:100;background:rgba(251,246,238,.94);backdrop-filter:blur(8px);border-bottom:1.5px solid var(--line);display:flex;align-items:center;gap:18px;padding:0 clamp(12px,2.4vw,32px)}
.nav .br{display:flex;align-items:center;gap:10px;font:600 22px/1 var(--serif);flex:none;font-variation-settings:"SOFT" 100,"WONK" 1}
.nav .br img{width:38px;height:auto}
.nav ul{list-style:none;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;flex:1;justify-content:flex-end}
.nav ul::-webkit-scrollbar{display:none}
.nav a{display:block;white-space:nowrap;text-decoration:none;color:var(--ink2);font:700 18px/1 var(--sans);padding:12px 10px;border-radius:999px}
.nav a:hover{background:var(--paper)}
.nav a.on{background:var(--ink);color:var(--cream)}
.nav a:focus-visible,.idxc:focus-visible,summary:focus-visible,button:focus-visible,.mk:focus-visible{outline:3px solid var(--blue);outline-offset:2px}
/* pantallas */
.pan{min-height:100vh;min-height:100svh;padding:calc(var(--nav) + 30px) clamp(18px,5vw,72px) 44px;display:flex;flex-direction:column;justify-content:center;border-bottom:1.5px solid var(--line)}
.pan.alt{background:var(--paper)}
.sechead{margin-bottom:22px}
.stag{display:inline-flex;align-items:center;gap:12px;font:800 19px/1 var(--sans);color:var(--c,var(--ink));margin-bottom:14px}
.stag i{font:700 22px/1 var(--serif);font-style:normal;background:var(--c,var(--ink));color:#fff;width:40px;height:40px;border-radius:50%;display:grid;place-items:center}
.lead{font-size:clamp(19px,1.7vw,23px);line-height:1.5;color:var(--ink2);max-width:62em;margin-top:14px}
.flag{background:#FFF3CF;border-left:6px solid var(--yellow);padding:14px 18px;border-radius:8px;font-size:18px;line-height:1.45;margin-top:18px;color:var(--ink)}
.flag::before{content:"Por confirmar · ";font-weight:800}
.flag:is(.x)::before{content:""}
.note-line{margin-top:20px;font-size:18px;color:var(--muted)}
.chip{display:inline-block;background:var(--ink);color:var(--cream);padding:12px 20px;border-radius:999px;font:700 19px/1 var(--sans)}
/* portada */
.cover{background:linear-gradient(180deg,var(--cream),var(--paper))}
.cv-top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:26px}
.cv-logo{height:70px;width:auto}
.cover h1{margin-bottom:20px}
.idx{display:grid;grid-template-columns:repeat(auto-fit,minmax(128px,1fr));gap:12px;margin:28px 0 18px}
.idxc{display:flex;flex-direction:column;gap:6px;text-decoration:none;color:var(--ink);background:var(--white);border:1.5px solid var(--line);border-top:7px solid var(--c);border-radius:14px;padding:16px 18px;transition:transform .15s}
.idxc:hover{transform:translateY(-3px)}
.idxc b{font:700 30px/1 var(--serif);color:var(--c)}
.idxc span{font:700 19px/1.25 var(--sans)}
.foot{margin-top:22px}
/* 1 números */
.nums{display:grid;grid-template-columns:repeat(5,1fr);gap:16px}
.num{background:var(--white);border:1.5px solid var(--line);border-top:8px solid var(--c);border-radius:16px;padding:22px 20px;display:flex;flex-direction:column;gap:8px}
.num b{white-space:nowrap;font:700 clamp(44px,3.9vw,54px)/1 var(--serif);color:var(--c);font-variation-settings:"SOFT" 100,"WONK" 1}
.num span{font:800 20px/1.25 var(--sans)}
.num small{font-size:18px;line-height:1.4;color:var(--muted)}
.lesson{margin-top:22px;background:var(--ink);color:var(--cream);border-radius:18px;padding:26px 30px}
.lesson h3{color:#FFD36B;margin-bottom:10px}
.lesson ul{list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:12px 36px}
.lesson li{font-size:19px;line-height:1.45;padding-left:22px;position:relative}
.lesson li::before{content:"";position:absolute;left:0;top:.55em;width:10px;height:10px;border-radius:50%;background:#FFD36B}
/* genéricos */
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:start}
.grid2.anchor{grid-template-columns:1fr 1.15fr;align-items:center}
.card{background:var(--white);border:1.5px solid var(--line);border-radius:18px;padding:26px 28px;margin-bottom:20px}
.card h3{margin-bottom:12px}
.card p{margin-top:12px;line-height:1.5}
.ticks{list-style:none;display:flex;flex-direction:column;gap:12px;margin-top:20px}
.ticks.tight{margin-top:14px;gap:10px}
.ticks li{position:relative;padding-left:32px;line-height:1.5}
.ticks li::before{content:"";position:absolute;left:0;top:.35em;width:18px;height:18px;border-radius:50%;background:var(--c,#C42670)}
.pan .ticks li::before{background:#C42670}
#s3 .ticks li::before,#s3b .ticks li::before{background:var(--wine)}
#s5 .ticks li::before{background:var(--blue)}
.flagli{background:#FFF3CF;border-radius:8px;padding:10px 14px 10px 36px!important}
.flagli::before{left:12px!important;top:.75em!important;background:var(--yellow)!important}
.bigprice{margin-bottom:6px}
.bigprice span{display:block;font:700 clamp(72px,9vw,128px)/.95 var(--serif);color:#7A3E9A;font-variation-settings:"SOFT" 100,"WONK" 1;letter-spacing:-.02em}
.bigprice small{display:block;font:800 21px/1.3 var(--sans);color:var(--muted);margin-top:8px}
.four{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.four figure,.eight figure{margin:0}
.lam34{aspect-ratio:3/4;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 2px 5px rgba(43,29,23,.10),0 22px 40px -22px rgba(43,29,23,.5)}
.lam34 img{width:100%;height:100%;object-fit:contain}
.four figcaption,.eight figcaption{margin-top:12px;font-size:18px;line-height:1.35;color:var(--ink2)}
.four figcaption b,.eight figcaption b{display:block;font:600 22px/1.15 var(--serif);color:var(--ink);margin-bottom:3px}
.eight{display:grid;grid-template-columns:repeat(8,1fr);gap:14px}
.eight figcaption b{font-size:20px}
.eight .pr{display:inline-block;margin-top:8px;background:var(--wine);color:#fff;font:800 19px/1 var(--sans);padding:8px 11px;border-radius:8px}
.tnote{margin-top:16px;max-width:60em}
/* tablas */
table{width:100%;border-collapse:collapse;background:var(--white);border-radius:16px;overflow:hidden;border:1.5px solid var(--line)}
th,td{padding:14px 16px;text-align:left;vertical-align:top;border-bottom:1.5px solid var(--line);font-size:19px;line-height:1.45}
th{font:800 18px/1.25 var(--sans);background:#F9F1E3;color:var(--ink2)}
tr:last-child td,tr:last-child th{border-bottom:0}
.combos td{vertical-align:middle;font:700 22px/1.2 var(--sans)}
.combos td small{display:block;font:500 18px/1.3 var(--sans);color:var(--muted);margin-top:3px}
.combos .cname{display:block;font:600 28px/1.1 var(--serif);margin-top:8px}
.combos .com{font:700 34px/1 var(--serif);color:var(--tealD);background:#E6F6F3}
.pairth{display:flex;gap:8px}
.pairth .th{width:74px;aspect-ratio:3/4;border-radius:8px;overflow:hidden;background:#fff;box-shadow:0 8px 16px -8px rgba(43,29,23,.45)}
.pairth img{width:100%;height:100%;object-fit:contain}
/* disponibilidad */
.stock{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.stock div{background:var(--white);border:1.5px solid var(--line);border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:4px}
.stock b{font:700 clamp(56px,6vw,88px)/1 var(--serif);color:#C42670}
.stock .hot b{color:var(--tealD)}
.stock span{font:800 22px/1.2 var(--sans)}
.stock small{font-size:18px;color:var(--muted)}
.delivery{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:16px}
.dl{background:var(--white);border:1.5px solid var(--line);border-left:8px solid var(--c);border-radius:14px;padding:22px 26px}
.dl h3{color:var(--c);margin-bottom:8px}
.dl p{font-size:21px;line-height:1.5}
.honest{margin-top:18px;background:var(--ink);color:var(--cream);border-radius:14px;padding:18px 24px;line-height:1.5}
/* calendario */
.cal{list-style:none;display:flex;flex-direction:column;border-top:1.5px solid var(--line)}
.cal li{display:grid;grid-template-columns:150px 1fr;gap:20px;padding:14px 0;border-bottom:1.5px solid var(--line)}
.cal .date{font:700 24px/1.15 var(--serif);color:#C42670}
#s3c .cal .date{color:var(--wine)}
.cal b{font:800 20px/1.3 var(--sans);display:block}
.cal p{line-height:1.45;font-size:19px}
.cal em{display:block;font:700 18px/1.3 var(--sans);color:var(--muted);font-style:normal;margin-top:3px}
.cal.compact li{padding:11px 0}
.cal.two{display:grid;grid-template-columns:1fr 1fr;column-gap:44px;border-top:0}
.cal.two li{grid-template-columns:104px 1fr;border-top:0}
.cal.two li:nth-child(-n+2){border-top:1.5px solid var(--line)}
/* pauta / chat */
.split{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.split div{background:var(--cream);border-radius:12px;padding:16px}
.split b{display:block;font:700 40px/1 var(--serif);color:#C42670}
.split span{display:block;font-weight:800;margin-top:4px}
.split small{display:block;font-size:18px;line-height:1.4;color:var(--muted);margin-top:6px}
.chat{background:#E9E1D3;border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:10px;margin-bottom:6px}
.bub{max-width:86%;padding:12px 16px;border-radius:14px;font-size:19px;line-height:1.45}
.bub.in{background:#fff;align-self:flex-start;border-top-left-radius:4px}
.bub.out{background:#D9F2E3;align-self:flex-end;border-top-right-radius:4px;display:flex;gap:14px;align-items:flex-start}
.bub.out img{width:84px;border-radius:8px;flex:none;background:#fff}
.t1{color:#C42670}.t2{color:#7A3E9A}.t3{color:var(--tealD)}
.msgcard{background:#D9F2E3;border-radius:14px;border-top-left-radius:4px;padding:18px 20px;font-size:19px;line-height:1.55;white-space:pre-line}
.mini td{font-size:19px}
.mini td:last-child{text-align:right;font-weight:800;white-space:nowrap}
.mini .tot td{background:#F9F1E3;font-weight:800;font-size:21px}
/* look and feel */
.mk-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;margin:6px 0 10px}
.mk-row:has(> .mk:nth-child(5)){grid-template-columns:repeat(5,1fr)}
.mk-row:has(> .mk:nth-child(4):last-child){grid-template-columns:repeat(4,1fr)}
.mk{position:relative;container-type:inline-size;width:100%;border-radius:10px;overflow:hidden;box-shadow:0 2px 6px rgba(43,29,23,.12),0 22px 40px -22px rgba(43,29,23,.55);cursor:zoom-in;background:#fff}
.mk.r45{aspect-ratio:4/5}
.mk.r916{aspect-ratio:9/16}
.mkin{--u:calc(100cqw/1080);position:absolute;inset:0;overflow:hidden;color:var(--ink);font-family:var(--sans)}
.mkin>*{position:absolute}
.mtop{left:calc(72*var(--u));right:calc(72*var(--u));top:calc(52*var(--u));display:flex;justify-content:space-between;align-items:center;font:600 calc(25*var(--u))/1 var(--serif);z-index:30}
.mtop>*{position:static}
.mbrand{display:flex;align-items:center;gap:calc(14*var(--u))}
.mbrand img{width:calc(50*var(--u));height:auto}
.mtop.dk{color:#FBF6EE}
.mn{font:600 calc(25*var(--u))/1 var(--serif)}
.mh{font-family:var(--serif);font-weight:600;font-variation-settings:"SOFT" 100,"WONK" 1;letter-spacing:-.015em;text-wrap:balance;z-index:10}
.mh.lt,.mtxt.lt,.mnote.lt{color:#FBF6EE}
.mh s{color:#76655A}
.c{text-align:center}
.mnote{font-family:var(--serif);font-style:italic;font-weight:500;color:#7A3E9A;z-index:10}
#s4b .mnote,#s4b .mnote{color:#0E8C7D}
.mtxt{font-weight:500;line-height:1.4;z-index:10;color:#4A3A31}
.mtxt b{font-weight:800;color:var(--ink)}
.mtxt.lt b{color:#fff}
.mcap{z-index:10;font-weight:600;color:#4A3A31}
.mcap b{display:block;font:600 1.35em/1.1 var(--serif);font-variation-settings:"SOFT" 100,"WONK" 1;color:var(--ink);margin-bottom:.2em}
.mchip{background:var(--wine);color:#fff;font-weight:800;padding:.4em .6em;border-radius:.3em;z-index:10;white-space:nowrap}
.mprice{color:#76655A;font-weight:700;z-index:10}
.mprice s{font-family:var(--serif);font-weight:600;color:#76655A}
.mprice i{font-style:normal;font-weight:600;font-size:.62em;margin-left:.3em}
.mplus{font-family:var(--serif);color:#0E8C7D;z-index:10}
.ml{position:absolute;border-radius:calc(18*var(--u));overflow:hidden;box-shadow:0 2px 5px rgba(43,29,23,.10),0 26px 54px -22px rgba(43,29,23,.45);z-index:6}
.ml img{width:100%;height:100%;object-fit:contain}
.mband{left:0;right:0;bottom:0;height:calc(150*var(--u));z-index:25;display:flex;align-items:center;justify-content:space-between;gap:calc(24*var(--u));padding:0 calc(64*var(--u));color:#fff;position:absolute}
.mbl{display:flex;flex-direction:column;gap:calc(6*var(--u));min-width:0}
.mbn{font:600 calc(27*var(--u))/1.1 var(--serif);opacity:.95;white-space:nowrap}
.mbp{font:700 calc(66*var(--u))/1 var(--serif);font-variation-settings:"SOFT" 100,"WONK" 1;white-space:nowrap}
.mbp small{font:800 calc(22*var(--u))/1 var(--sans);margin-left:calc(10*var(--u));opacity:.85}
.mbc{text-align:right;font:800 calc(28*var(--u))/1.15 var(--sans);flex:none}
.mbc small{display:block;font:600 calc(19*var(--u))/1.3 var(--sans);opacity:.9;margin-top:calc(6*var(--u))}
.mcard{background:var(--white);border-radius:calc(26*var(--u));z-index:10;color:var(--ink)}
.mcard b{display:block;font:600 1.15em/1.15 var(--serif);margin-bottom:.25em}
.mcard.dk{background:var(--ink);color:#FBF6EE}
.mkin[style*="#2B1D17"] .mcard,.mkin[style*="rgb(43"] .mcard{background:rgba(255,255,255,.1);color:#FBF6EE}
.mpill{display:inline-flex;align-items:center;gap:.5em;background:#25D366;color:#fff;font-weight:800;padding:.7em 1.1em;border-radius:999px;z-index:10;white-space:nowrap}
.mstk{background:#fff;color:var(--ink);border-radius:calc(30*var(--u));display:flex;align-items:center;justify-content:center;gap:.5em;font-weight:800;z-index:40;box-shadow:0 10px 30px rgba(0,0,0,.25)}
.mph{overflow:hidden}
.mph img{width:100%;height:100%;object-fit:cover}
.mshade{inset:0}
.mtime{background:rgba(0,0,0,.55);color:#fff;padding:.4em .8em;border-radius:999px;font-weight:700;z-index:12}
.meta{font-size:18px;color:var(--muted);margin:6px 0 18px}
.capbox{background:var(--white);border:1.5px solid var(--line);border-radius:16px;padding:18px 22px;margin-top:14px}
.caphead{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:8px;flex-wrap:wrap}
.capbox pre{font:500 19px/1.55 var(--sans);white-space:pre-wrap;word-wrap:break-word}
.copy{font:800 18px/1 var(--sans);background:var(--ink);color:var(--cream);border:0;border-radius:999px;padding:12px 18px;cursor:pointer}
.copy.ok{background:var(--tealD)}
.stories{display:grid;grid-template-columns:1fr 1fr;gap:28px;max-width:900px}
.stories .mk{max-width:340px;margin:0 auto 12px}
.adwrap{display:grid;grid-template-columns:minmax(240px,350px) 1fr;gap:34px;align-items:start}
.sbt{margin-bottom:12px}
.sb{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
.sb figure{margin:0}
.sb figcaption{font-size:18px;line-height:1.4;margin-top:8px;color:var(--ink2)}
.sb figcaption b{display:block;font:800 19px/1.2 var(--sans);color:#7A3E9A}
/* enero */
.fase2{margin-bottom:18px}
.ab thead th{vertical-align:bottom;font-size:19px}
.ab th.ca{background:#E6F6F3;color:var(--tealD)}
.ab th.cb{background:#E8F0F9;color:#2A5C93}
.ab em{font:800 18px/1 var(--sans);background:var(--tealD);color:#fff;padding:5px 9px;border-radius:999px;font-style:normal;margin-left:6px;vertical-align:middle;white-space:nowrap}
.ab tbody th{width:150px;background:#F9F1E3}
.reco{margin-top:18px;background:var(--ink);color:var(--cream);border-radius:14px;padding:18px 24px;line-height:1.5}
/* decisiones */
.decs{display:flex;flex-direction:column;gap:12px}
.dec{display:grid;grid-template-columns:54px 1.2fr 1fr 36px;gap:20px;align-items:center;background:var(--white);border:1.5px solid var(--line);border-radius:16px;padding:18px 22px}
.dec.extra{border-style:dashed;border-color:#C24A0A}
.dn{font:700 28px/1 var(--serif);background:#C24A0A;color:#fff;width:48px;height:48px;border-radius:50%;display:grid;place-items:center}
.dq h3{font-size:clamp(21px,1.9vw,26px)}
.who{display:block;font:700 18px/1.3 var(--sans);color:var(--muted);margin-top:6px}
.dr{background:#E6F6F3;border-radius:12px;padding:12px 16px;font-size:19px;line-height:1.45}
.dr b{display:block;font:800 18px/1 var(--sans);color:var(--tealD);margin-bottom:5px;letter-spacing:.01em}
.dok{width:30px;height:30px;border:2.5px solid var(--line);border-radius:8px}
.accT{margin:28px 0 12px}
.accs{display:flex;flex-direction:column;gap:10px}
details{background:var(--white);border:1.5px solid var(--line);border-radius:14px}
summary{cursor:pointer;list-style:none;padding:18px 22px;font:700 22px/1.2 var(--serif);display:flex;justify-content:space-between;align-items:center;gap:12px}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";font:700 32px/1 var(--sans);color:#C24A0A}
details[open] summary::after{content:"\\2212"}
summary em{font:700 18px/1 var(--sans);font-style:normal;color:var(--muted);margin-left:auto;margin-right:12px}
.accb{padding:0 22px 20px}
.accb h4{margin:16px 0 6px;color:#C24A0A}
.accb ol{padding-left:28px}
.accb li{margin:8px 0;line-height:1.5;font-size:19px}
/* cierre */
.steps td:first-child{white-space:nowrap}
.close{margin-top:22px;font:600 clamp(22px,2.2vw,30px)/1.3 var(--serif);max-width:34em}
/* zoom */
.zoom{position:fixed;inset:0;z-index:300;background:rgba(25,14,9,.9);display:none;align-items:center;justify-content:center;padding:20px;cursor:zoom-out}
.zoom.on{display:flex}
.zoom .mk{cursor:zoom-out;max-width:none}
.zoom .mk.r45{height:min(92vh,calc((100vw - 40px)*1.25));width:calc(min(92vh,calc((100vw - 40px)*1.25))*.8);aspect-ratio:auto}
.zoom .mk.r916{height:min(94vh,calc((100vw - 40px)*1.7778));width:calc(min(94vh,calc((100vw - 40px)*1.7778))*.5625);aspect-ratio:auto;margin:0}
.zoomx{position:fixed;top:14px;right:18px;color:#fff;font:800 20px/1 var(--sans);background:rgba(255,255,255,.18);padding:12px 18px;border-radius:999px;z-index:310}
/* responsive */
@media (max-width:1180px){
 .nums{grid-template-columns:repeat(3,1fr)}
 .eight{grid-template-columns:repeat(4,1fr)}
 .mk-row:has(> .mk:nth-child(5)),.mk-row:has(> .mk:nth-child(4):last-child){grid-template-columns:repeat(3,1fr)}
 .nav .br span{display:none}
}
@media (max-width:900px){
 .grid2,.grid2.anchor,.adwrap,.stories{grid-template-columns:1fr}
 .lesson ul{grid-template-columns:1fr}
 .dec{grid-template-columns:48px 1fr;gap:12px}
 .dec .dr{grid-column:1/-1}
 .dok{display:none}
 .mk-row:has(> .mk:nth-child(5)),.mk-row:has(> .mk:nth-child(4):last-child),.mk-row{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:14px;padding-bottom:10px}
 .mk-row .mk{flex:0 0 min(72vw,320px);scroll-snap-align:start}
 .stories .mk{max-width:300px}
}
@media (max-width:640px){
 body{font-size:19px}
 :root{--nav:58px}
 .pan{padding:calc(var(--nav) + 26px) 16px 44px;min-height:auto}
 .nav .br{display:none}
 .nums{grid-template-columns:1fr}
 .num{flex-direction:row;flex-wrap:wrap;align-items:baseline;gap:4px 14px}
 .num b{font-size:52px}
 .num small{flex-basis:100%}
 .four{grid-template-columns:repeat(2,1fr)}
 .eight{grid-template-columns:repeat(2,1fr)}
 .stock,.delivery,.split{grid-template-columns:1fr}
 .cal li,.cal.two li{grid-template-columns:1fr;gap:4px}
 .cal.two{display:block}
 .cal.two li:nth-child(2){border-top:0}
 .cv-logo{height:64px}
 .sb{grid-template-columns:1fr 1fr}
 /* tablas a tarjetas */
 table,thead,tbody,tr,th,td{display:block}
 thead{display:none}
 tr{border-bottom:2px solid var(--line);padding:8px 0}
 td,tbody th{border:0;padding:6px 14px}
 td[data-l]::before{content:attr(data-l);display:block;font:800 18px/1.2 var(--sans);color:var(--muted);margin-bottom:2px}
 .ab tbody th{width:auto;background:#F9F1E3;font-size:19px;margin-top:6px}
 .ab td:nth-of-type(1)::before{content:"Opción A";font:800 18px/1.2 var(--sans);color:var(--tealD);display:block;margin-bottom:2px}
 .ab td:nth-of-type(2)::before{content:"Opción B";font:800 18px/1.2 var(--sans);color:#2A5C93;display:block;margin-bottom:2px}
 .ab tbody td{border-top:0}
 .combos td{font-size:20px}
 .mini tr{display:flex;justify-content:space-between;padding:6px 0}
 .mini td{display:block}
}

/* N · plan de esta semana */
.wk{display:grid;grid-template-columns:1fr 1.25fr;gap:24px;align-items:stretch}
.wk .card{margin-bottom:0;display:flex;flex-direction:column}
.wkt{display:inline-block;align-self:flex-start;font:800 16px/1 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:#fff;background:var(--wine);padding:9px 12px;border-radius:8px;margin-bottom:12px}
.wkB .wkt{background:var(--purple)}
.seg{--c:#9A6A12;margin-top:4px}
.figs2,.figs4{display:grid;gap:12px;margin:6px 0 4px}
.figs2{grid-template-columns:repeat(2,1fr)}.figs4{grid-template-columns:repeat(4,1fr)}
.figs2 figure,.figs4 figure{margin:0}
.figs2 figcaption,.figs4 figcaption{margin-top:8px;font-size:17px;line-height:1.3}
.figs2 figcaption b,.figs4 figcaption b{display:block;font:600 19px/1.15 var(--serif);margin-bottom:4px}
.figs2 .pr,.figs4 .pr{display:inline-block;background:var(--wine);color:#fff;font:800 17px/1 var(--sans);padding:7px 9px;border-radius:7px}
.figs4 .pr{background:var(--purple)}
#s0 .ticks li::before{background:var(--wine)}
.rule72{margin-top:14px;background:#F3EAF7;border-left:6px solid var(--purple);border-radius:8px;padding:14px 16px;font-size:18px;line-height:1.45}
.wk2{margin-top:24px}
.wk>*,.wk2>*{min-width:0}
.qs{padding-left:24px;display:flex;flex-direction:column;gap:8px;font-size:18px;line-height:1.4}
@media (max-width:1000px){.wk{grid-template-columns:1fr}}
@media (max-width:640px){.figs4{grid-template-columns:repeat(2,1fr)}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.idxc{transition:none}}
`;

/* =====================  JS  ===================== */
const JS = `
(function(){
 var pans=[].slice.call(document.querySelectorAll('.pan'));
 var links=[].slice.call(document.querySelectorAll('.nav a'));
 function setOn(sec){links.forEach(function(a){a.classList.toggle('on',a.getAttribute('data-s')===sec)})}
 var cur=0;
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){cur=pans.indexOf(e.target);setOn(e.target.getAttribute('data-sec'));var a=document.querySelector('.nav a.on');if(a&&a.scrollIntoView&&window.innerWidth<900)a.scrollIntoView({inline:'center',block:'nearest'})}})},{rootMargin:'-45% 0px -50% 0px'});
 pans.forEach(function(p){io.observe(p)});
 function go(i){i=Math.max(0,Math.min(pans.length-1,i));pans[i].scrollIntoView({behavior:'smooth',block:'start'})}
 var z=document.getElementById('zoom');
 document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){z.classList.remove('on');z.querySelectorAll('.mk').forEach(function(n){n.remove()});return}
  if(z.classList.contains('on'))return;
  var t=e.target&&e.target.tagName;if(t==='INPUT'||t==='TEXTAREA'||t==='SUMMARY')return;
  if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();go(cur+1)}
  if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();go(cur-1)}
 });
 function openZ(n){z.querySelectorAll('.mk').forEach(function(x){x.remove()});var c=n.cloneNode(true);c.removeAttribute('tabindex');z.appendChild(c);z.classList.add('on')}
 document.querySelectorAll('.mk').forEach(function(n){n.addEventListener('click',function(){openZ(n)});n.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openZ(n)}})});
 z.addEventListener('click',function(){z.classList.remove('on');z.querySelectorAll('.mk').forEach(function(n){n.remove()})});
 document.querySelectorAll('.copy').forEach(function(b){b.addEventListener('click',function(){
  var el=document.getElementById(b.getAttribute('data-t'));var txt=el.innerText;
  function done(){b.textContent='Copiado';b.classList.add('ok');setTimeout(function(){b.textContent='Copiar texto';b.classList.remove('ok')},1800)}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,fb)}else fb();
  function fb(){var r=document.createRange();r.selectNodeContents(el);var s=window.getSelection();s.removeAllRanges();s.addRange(r);try{document.execCommand('copy');done()}catch(x){}s.removeAllRanges()}
 })});
})();
`;

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Comité del 17 de diciembre · Esperanza Arcila · We Rock</title>
<style>${CSS}</style>
</head>
<body>
<nav class="nav" aria-label="Secciones de la presentación">
 <div class="br"><img src="assets/logo-mark.png" alt=""><span>Comité 17 dic</span></div>
 <ul>${nav.map(([id, l]) => `<li><a href="#${id}" data-s="${id}">${({inicio:'Inicio',s0:'Ahora',s1:'1 Dónde estamos',s2:'2 Libreta $45.000',s3:'3 Navidad',s4:'4 Look and feel',s5:'5 Enero',s6:'6 Decisiones',s7:'7 Cierre'})[id]}</a></li>`).join('')}</ul>
</nav>
<main>
${cover}
${s0}
${s1}
${s2a}
${s2b}
${s2c}
${s2d}
${s2e}
${s3a}
${s3b}
${s3c}
${s4a}
${s4b}
${s4c}
${s4d}
${s4e}
${s5}
${s6}
${s7}
</main>
<div class="zoom" id="zoom" role="dialog" aria-label="Vista grande"><span class="zoomx">Cerrar · Esc</span></div>
<script>${JS}</script>
</body>
</html>
`;
fs.writeFileSync(OUT, html);
console.log('index.html', Math.round(html.length / 1024) + ' KB');
