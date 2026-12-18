# Notas de la presentación del comité · 17 de diciembre de 2026

Entregable local de Diseño, Copy y Director de arte. Nada publicado, nada en GitHub, nada enviado.

## Cómo abrirla
- Doble clic en `index.html` (todo es local: fuentes, fotos y estilos van dentro de la carpeta, sin CDN).
- O `node serve.js` y abrir http://localhost:8096 (puerto propio, no toca el `serve.js` de la carpeta madre).
- Teclado: flechas ← → pasan de pantalla; tocar un mockup lo abre grande (Esc cierra); cada caption tiene botón "Copiar texto".
- Se regenera con `node _generar.cjs` (el HTML sale de ese archivo; los textos y los precios están arriba).
- Revisada en 1366 px y en 390 px: sin desbordes horizontales, sin textos menores de 18 px fuera de los mockups, fotos sin deformar (todas en lámina 3:4 completa).

## Fotos usadas (copias optimizadas en `assets/fotos/`, 900 × 1200 WebP, todas bajo 120 KB; originales intactos)
| Archivo | Origen |
|---|---|
| libreta-arbol, libreta-colibri, libreta-delfin, libreta-dinosaurio | `_fotos-sesion/libretas/editadas/*-portada.jpg` |
| libreta-colibri-interior | `_fotos-sesion/libretas/editadas/colibri-interior.jpg` |
| pieza-arbol, pieza-colibri, pieza-delfin, pieza-dinosaurio, pieza-santa, pieza-media-luna, pieza-corazon, pieza-leon, pieza-sirena | `_fotos-sesion/editadas/productos/<pieza>/galeria/<pieza>-01.webp` (foto 01, frente) |
| pieza-reno-rojo | `_fotos-sesion/editadas/nuevas/reno-rojo/galeria/reno-rojo-01.webp` |
| esperanza-pintando | `esperanza-arcila-contenidos-dic-ene/assets/photos/w/pintando-2-lg.webp` (la misma foto de la tienda y de la parrilla, no está en `_fotos-sesion/editadas`) |
| logo-mark.png, logo-full.png, fonts/ | `esperanza-arcila-contenidos-dic-ene/assets/brand/` |

Reglas cumplidas: fotos de producto siempre como lámina 3:4 completa (sin recortes, sin fondo extendido ni fundido). Las portadas de libretas tienen fondo blanco propio. No se usó el certificado C0751 ni ninguna foto con cédula. No hay libretas personalizadas en ninguna pieza.

## Precios (de dónde sale cada uno)
- Libretas: $45.000 (ancla que pidió Diego; la tienda las tiene en $45.000 y $55.000 según las hojas, ver dudas).
- Combos, sección 4 de `ESTRATEGIA-MARKETING-dic-ene.md`: Navidad $172.500 → $155.250 (comunicar $155.000); Colibrí $195.000 → $175.500 ($175.000); Delfín $215.000 → $193.500 ($193.000); Dinosaurio $215.000 → $193.500 ($193.000). El "Ahorras" de cada lámina es la suma menos el precio redondo ($17.500, $20.000, $22.000, $22.000).
- Piezas de la Campaña 2, precios oficiales de la tienda (`assets/data/items.json` de la parrilla), sin redondear: Árbol de Navidad $127.500, Media Luna Navideña $127.500, Corazón $127.500, Santa Claus $150.000, Reno Rojo $150.000, Colibrí $150.000, León $150.000, Sirena $170.000. Figuras hermanas de los combos: Árbol $127.500, Colibrí $150.000, Delfín $170.000, Dinosaurio $170.000.
- Pauta: $150.000 por 7 días (19 al 25 dic), $100.000 remarketing y $50.000 frío (estrategia, sección 5). Enero: A $0 a $80.000, B $350.000 (propuesta de enero).
- Cifras del Informe Nº 06 usadas: 102 personas, 0 ventas por WhatsApp, 7 de 13 "no era el momento", 4 de 13 precio, 17 % (17 de 101), 42 preguntaron cuánto cuesta. Las 2 ventas de la página se muestran como "no son resultado de los anuncios".

## Supuestos que tomé (propuesta de We Rock, no vienen de un documento)
1. Campaña 2 completa: la selección de las 8 piezas (4 de Navidad y 4 de regalo), el mensaje de urgencia, el calendario de historias del 18 al 24 y el reparto del presupuesto ($50.000 remarketing libreta, $50.000 remarketing piezas, $50.000 frío para la libreta).
2. Un solo mensaje personal por contacto (libreta más una segunda línea con 3 figuras), para no escribirles dos veces. Tandas de 30, 30, 30 y 11 los días 18 y 19.
3. Fecha límite para pedir con entrega en mano: martes 22 a las 6 p. m. (marcada "por confirmar").
4. Si se quiere empujar más las piezas: +$100.000 (total $250.000). Es una cifra mía.
5. Metas de la Campaña 2 (10 conversaciones con pieza elegida y 3 piezas vendidas hasta el 31 dic): mías, de prueba.
6. Anuncios de Navidad solo en Cajicá, Chía y Bogotá, porque solo ahí se puede entregar el 23 y 24.
7. Respuestas rápidas de WhatsApp Business: las activa Esperanza con los textos de We Rock (no se pide control de su WhatsApp).
8. Textos en la voz de Esperanza: primera persona, tuteo con sus clientas (como la parrilla). Los captions cierran con la fórmula de la parrilla (los dos enlaces están en el perfil), sin URL. Las láminas hablan con la voz de marca ("Pídela", "Escríbenos"). Sin emojis. En la página, a Esperanza y Diego se les habla en forma impersonal para no mezclar tú y usted.
9. Caveat (la letra manuscrita de la parrilla) no está en el disco y requería Google Fonts: las notas usan Fraunces cursiva, que sí va incluida.
10. Las libretas de las láminas dicen "con mis pinturas en la portada" (son reproducciones impresas de sus obras, no portadas pintadas a mano).

## Dudas para Dirección y para el comité
1. Precio de las libretas: la tienda tiene $45.000 (hojas rayadas por un lado) y $55.000 (rayadas por ambos lados). La campaña dice $45.000 para las 24. Esperanza debe confirmarlo (aviso amarillo en la pantalla de la Campaña 1).
2. Qué piezas tiene hechas Esperanza hoy. Las figuras se pintan por pedido (5 a 8 días hábiles) y los pedidos de Navidad cerraban el 16 dic. Los combos y la Campaña 2 solo funcionan para el 23 y 24 con piezas ya listas; si no, salen con fecha de enero (está escrito en la página).
3. Quién sube el límite de gasto de la cuenta de anuncios (hoy $407.000, según la estrategia) y cuánto de los $150.000 es realmente nuevo frente a lo ya gastado.
4. `COMITE-17-DIC.md` trae 14 preguntas para Esperanza y 6 para Diego (no 12): las puse todas en el acordeón de la pantalla 6. Algunas ya están contestadas por la estrategia (22 libretas, $45.000).
5. Qué libretas quedan por diseño después de las 2 que vendió Esperanza (la página dice "22" en total, sin repartir por diseño).
6. Datos que el Informe Nº 06 sigue marcando "por confirmar" no se usaron: gasto final, conteo final de la encuesta, valor de las 2 libretas y del León. El 7 de 13 y el 4 de 13 son del conteo del 12 dic, 8:30 p. m.
7. El anuncio de 15 segundos es un mockup con una foto de Esperanza pintando y un guion de 4 cuadros. El video real se arma con cortes del material de la sesión (Video) y no está hecho.
8. Los precios redondos del combo ya traen un poco más del 10 % de descuento (por ejemplo $155.000 contra $155.250). Decide Esperanza.

## Actualización del 17 de diciembre, 12:05 (orden de Dirección)
- Pantalla nueva «Plan de esta semana» (`#s0`, entre la portada y la pantalla 1; en el menú se llama «Ahora»). Las demás pantallas no cambiaron de contenido; solo el índice de portada suma la tarjeta «Nuevo» y el menú se apretó un poco para que quepa.
- Estrategia de una página: `ESTRATEGIA-SEMANA-NAVIDAD.md`.
- Fotos nuevas en `assets/fotos/`: `pieza-perro-sentado.webp`, `pieza-galgo.webp`, `pieza-elefante.webp`, `pieza-elefante-multicolor.webp` (reveladas desde `catalogo-navidad-2026/img/hq`).
- Respaldo de lo anterior para deshacer: `_respaldo/2026-12-17-antes-pantalla-semana/` (ver `LEEME.txt`).
- Revisada a 1366 px y a 390 px sin desborde horizontal.
- Anuncios de esta semana: `anuncios-libreta-dic-2026/ronda-2-navidad-perros-elefantes/` (27 PNG).
- 2:25 p. m., corrección de David: Esperanza pinta a pedido. Se quitó «solo se pautan las listas», el modelo es «la pinto para ti» con cupo de Navidad, y las preguntas del comité pasan a ser cuatro (días por figura, cupo antes del 24, fecha límite, anticipo). Respaldo previo en `_respaldo/2026-12-17-antes-pantalla-semana/*-antes-correccion-1425.*`.
- 3 p. m. aprox.: video primero en cada conjunto (video de Esperanza pintando como anuncio principal, imágenes como variantes). La prueba se sigue midiendo por conjunto.
- 3:55 p. m., decisión de David: segmentación solo Colombia. Zona de entrega con pin y radio, idioma español, ubicación e idioma como controles fijos de Advantage+ audience, mismo público en perros y elefantes, revisión del +57 en el chat. Meta ya no ofrece «Personas que viven en esta ubicación» (la quitó en 2023): si aparece el viernes se escoge. Versión anterior en el historial de git.
- 4:00 p. m., David: «Mejoremos mucho los anuncios de Navidad». Diseño rehízo N1 a N5 y sumó N6 Papá Noel ($150.000, confirmado en la tienda) y N7 trío; galería actualizada. Versión anterior en el repo de anuncios, `_respaldo/2026-12-17-1600-navidad-v1/`.
- 4:20 p. m., informe de Read.ai (comité terminó 3:56 p. m.): pauta sale esta noche, $150.000 en 7 días, prueba se decide el domingo 20 en la noche, Papá Noel en Navidad, 3 libretas encargadas, solo Colombia por una consulta desde Ecuador. Actualizados estrategia, «Ahora» y galería.
- 9:32 p. m., corrección de Esperanza al aprobar: «entrega en mano» pasa a «entrega a domicilio» y se quita «a pedido» («Cada pieza es pintada por mí a mano. No a pedido»). Cambiado en estrategia, presentación, galería (texto) y todos los anuncios; las notas anteriores de esta lista quedan como historial.
- 9:41 p. m., Esperanza confirma: el domicilio se cobra aparte y la fecha límite de pedidos para entregar el 23 y 24 es el martes 22 a las 6 p. m. Cambiado en anuncios (textos y sello), estrategia, presentación y texto de la galería.
