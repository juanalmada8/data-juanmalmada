# Tasks

## 1. Etapa 1 — Base: datos, textos y que todo se vea

- [ ] 1.1 Crear la rama `feat/rediseno-organico` desde `main`.
- [ ] 1.2 Pasar a `docs/specs/02-contenido.md` todos los textos del brief, con los ajustes de la tabla de decisiones de design.md: hero, las siete filas de «Lo que cambia», casos, «Por dónde empezar», carta, «Cómo trabajamos», las seis preguntas, cierre, pie y 404.
- [ ] 1.3 Centralizar en `sitio.ts` el mail, Instagram, LinkedIn, el número de WhatsApp y los mensajes `base` y `charla`. Adaptar `lib/whatsapp.ts`.
- [ ] 1.4 Crear `BotonWhatsApp.astro`, que es el único estilo lima. Hacer que `Falta.astro` se dibuje solo en desarrollo.
- [ ] 1.5 Sacar `data-aparece` y su CSS y JS de todo el sitio, para que el contenido se vea siempre.
- [ ] 1.6 Barra con Casos · Quién soy · Preguntas y «Escribime», sin índice numerado ni progreso. Enlaces de texto ocultos por debajo de 768 px.
- [ ] 1.7 Pie en una línea con el logo chico, el lema, Instagram · LinkedIn · Mail en texto y «Argentina · 100% remoto · © año», con el año calculado.
- [ ] 1.8 Capturas a 1280 y 390 px de la barra y el pie. Revisarlas.

## 2. Etapa 2 — Hero y «Lo que cambia»

- [ ] 2.1 Reescribir `Hero.astro` con el h1, la bajada, «Contame qué hacés a mano →», «o mirá un caso real ↓» y la línea chica, sin redes, tildes ni carrusel.
- [ ] 2.2 Agregar la foto opcional (`src/assets/juanma/hero.jpg` con `<Image>`): a la derecha en escritorio, arriba y chica en el celular, y una columna si no está.
- [ ] 2.3 Crear `LoQueCambia.astro` con el subtítulo, las siete filas «Hoy / Con un sistema» con líneas finas y rótulos accesibles, y la línea «¿Lo tuyo es otra cosa?» con el enlace de texto.
- [ ] 2.4 Borrar `CarruselHero.astro`, `Conectado.astro`, `QueHago.astro`, `data/temas.ts` y `tests/temas.test.mjs`.
- [ ] 2.5 Capturas a 1280 y 390 px, con y sin una foto de prueba local que no se commitea. Revisar que el hero entre en la primera pantalla.

## 3. Etapa 3 — Casos y «Por dónde empezar»

- [ ] 3.1 Cambiar el esquema de casos a `antes?`, `queArme`, `queCambio?`, `testimonio?` y `video?` en lugar de `partes`. Migrar `oral.md`, con el «Antes» confirmado por Juanma, y `staffy.md`, con el «Antes» pendiente.
- [ ] 3.2 Reescribir `Casos.astro`:
  - Título y subtítulo.
  - Bloques anchos apilados, con la captura real grande y el texto Antes → Qué armé → Qué cambió, sin «Ver más».
  - Nombre y enlace de texto al sitio.
  - Cierre «El próximo puede ser el tuyo.» con el botón.
- [ ] 3.3 Crear `PrimerPaso.astro` (`#empezar`, sobre pino) con la etiqueta, el h2, el texto, los tres guiones y «Quiero mi charla →» con el mensaje `charla`.
- [ ] 3.4 Capturas a 1280 y 390 px. Revisarlas.

## 4. Etapa 4 — Quién soy, preguntas, cierre y 404

- [ ] 4.1 Crear `QuienSoy.astro`, que reemplaza a `Nota.astro` y `ComoTrabajo.astro`:
  - El h2 «Hola, soy Juanma» y los cuatro párrafos.
  - La firma con `alt="Firma de Juanma"`.
  - La foto opcional (`carta.jpg`, o `hero.jpg` si es la única).
  - «Cómo trabajamos» en tres pasos de texto.
- [ ] 4.2 Reescribir `Preguntas.astro` con las seis preguntas, en `<details>` con líneas finas.
- [ ] 4.3 Reescribir `Contacto.astro` como el cierre «¿Qué hacés hoy a mano?», sobre pino y centrado, con el botón y «¿Preferís mail?».
- [ ] 4.4 Ajustar `WhatsAppFlotante.astro`: botón chico que se esconde con el cierre y el pie.
- [ ] 4.5 404 con un solo botón, «Volver al inicio», y un enlace de texto a WhatsApp.
- [ ] 4.6 Borrar `Nota.astro`, `ComoTrabajo.astro`, `Redes.astro` y los íconos que queden sin uso. Armar el orden final en `index.astro`.
- [ ] 4.7 Capturas a 1280 y 390 px. Revisarlas.

## 5. Etapa 5 — SEO, tests, docs y cierre

- [ ] 5.1 Sumar `@astrojs/sitemap` (excluye la 404) y `public/robots.txt` con `Sitemap:`, y poner el título y la descripción nuevos.
- [ ] 5.2 Agregar en `Base.astro` el JSON-LD `ProfessionalService` a partir de `sitio.ts`, y OG y Twitter card con `og-default.png` hasta que haya foto.
- [ ] 5.3 Actualizar los tests:
  - Guardia de copy según design.md, decisión 5.
  - Que no haya `[[FALTA` ni `TODO` en `dist/`.
  - Como mucho cinco `.boton-wa` y la lima solo en ese botón.
  - Que Instagram y LinkedIn aparezcan solo en el pie.
  - Contraste del texto chico sobre salvia y sobre pino.
- [ ] 5.4 Actualizar los docs:
  - `01-marca.md`: la lima exclusiva, la itálica una vez, las líneas finas y sin tarjetas.
  - `03-arquitectura.md`: registro de decisiones, incluida la reversión de «gratis» y «sin costo».
  - `04-calidad.md`.
  - `pendientes-juanma.md`: fotos, Mercado Libre, ciudad, cifras y testimonios, el «Antes» de Staffy, la hermana, el mail con dominio y la analítica. Sin precio ni plazo del turnero.
  - `AGENTS.md`, si cambian los comandos.
- [ ] 5.5 Verificar:
  - `npm run check`, `npm test` y `npm run build`.
  - axe a 390, 768 y 1280, con y sin movimiento reducido.
  - Lighthouse móvil de 95 o más en las cuatro categorías.
  - Sin scroll horizontal de 360 a 1920 px.
  - Captura de página completa sin bloques en blanco.
  - Página sin JavaScript.
- [ ] 5.6 Correr el subagente `revisor-de-marca` y resolver lo que marque.
- [ ] 5.7 Capturas finales a 390, 768 y 1280. Abrir el PR a `main` con las capturas, sin mergear.
- [ ] 5.8 Juanma revisa en la vista previa del PR.
