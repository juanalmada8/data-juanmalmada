# Proposal

## Why

La web publicada (merge de #9) se ve como una plantilla hecha con IA: el índice va numerado, todos los títulos repiten la misma fórmula, hay un carrusel de mockups inventados y todo son tarjetas de colores. Además repite los servicios tres veces, tiene demasiados botones y no muestra a la persona ni pruebas de lo que cambió. Juanma pasó un brief (2026-12-20) para llevarla a un registro más «orgánico y pragmático»: una carta de un profesional de confianza, con una sola acción (escribir por WhatsApp), un primer paso concreto (una charla de 30 minutos) y textos para quien no sabe nada de tecnología. Una segunda tanda de cambios del mismo día deja claro el posicionamiento: no es «el del turnero», resuelve cualquier cosa que un negocio o una empresa haga a mano, del comercio chico a la empresa grande, y ningún servicio puntual domina la página.

## What Changes

- **BREAKING (diseño):** se pasa de una landing de tarjetas a un layout editorial. Hay una columna de lectura de unos 680 px alineada a la izquierda, separadores finos en lugar de cajas y la jerarquía la dan la tipografía y el aire.
- **Una sola acción principal: WhatsApp.** Es el mismo botón lima en la barra («Escribime»), el hero, el cierre de casos, «Por dónde empezar» y el cierre final, más el flotante en el celular. Salen «Charlemos» ×4, los seis «Esto me pasa» y las filas de redes en el hero y en el contacto. Las redes quedan solo en el pie, como texto chico.
- **Barra sin numerar:** Casos · Quién soy · Preguntas, y el botón «Escribime». Se van el índice 01–04 y su barra de progreso.
- **Hero nuevo:** «Dejá de hacer a mano lo que puede hacerse solo.», con bajada en primera persona, el botón «Contame qué hacés a mano →» y un link de texto a los casos. Se suma la foto real de Juanma si la pasa. Salen el carrusel, los tildes y las pastillas de redes.
- **«Lo que cambia en el día a día»** reemplaza al carrusel, a «Todo conectado» y a «¿Te suena alguna de estas?». Lleva el subtítulo «Del comercio de barrio a la empresa con cientos de empleados…» y una tabla de cinco filas «Hoy / Con un sistema», que va de los turnos y pedidos a los reportes de una empresa, sin botones por fila. **BREAKING:** se borran `CarruselHero`, `Conectado`, `QueHago` y `temas.ts`.
- **Casos «Cosas que ya están funcionando»:** con el subtítulo «Dos ejemplos de cosas muy distintas. Lo tuyo puede ser otra cosa.» y bloques anchos con captura real y el texto Antes → Qué armé → Qué cambió, todo visible y sin «Ver más». Los testimonios y las cifras se muestran solo cuando Juanma los cargue.
- **«Por dónde empezar» (`#empezar`):** la única sección comercial, sobre fondo pino. Ofrece «Una charla de 30 minutos, sin costo», con tres guiones y el botón «Quiero mi charla →», que tiene su propio mensaje precargado. Reemplaza al Turnero del primer brief y no muestra precios.
- **«Quién soy» (`#quien-soy`):** reemplaza a la nota. Es una carta en primera persona con foto opcional y la firma (con `alt`), más «Cómo trabajamos» en tres pasos de texto, sin números gigantes ni las cajas «Lo que hago / Lo que no hago».
- **Preguntas:** seis preguntas con separadores finos y respuestas nuevas. «¿Cuánto sale?» y «¿Cuánto tarda?» responden con rangos («de días a semanas»), sin precios.
- **Cierre «¿Qué hacés hoy a mano?»:** bloque pino centrado con el botón de WhatsApp y el mail en texto chico. Reemplaza a «Contame qué necesitás.» y a las cuatro tarjetas.
- **Pie en una línea:** logo chico, lema, Instagram · LinkedIn · Mail en texto y «Argentina · 100% remoto · © año».
- **404:** un solo botón («Volver al inicio») y un link de texto a WhatsApp.
- **SEO:** título y descripción nuevos, `@astrojs/sitemap`, `robots.txt`, OG 1200×630 y JSON-LD `ProfessionalService`.
- **Contenido visible siempre:** la aparición al scrollear no puede ocultar nada sin JS ni con movimiento reducido, ni en las capturas de página completa.
- **Configuración centralizada:** el número de WhatsApp, los mensajes precargados y el mail quedan en un solo archivo de datos.
- Fuera de alcance (opcional, a confirmar): la analítica por clic. Si va, se usa Cloudflare Web Analytics, que no pone cookies.

## Capabilities

### New Capabilities
- `primer-paso`: la sección «Por dónde empezar», con la charla de 30 minutos como única oferta comercial y su CTA propio.
- `quien-soy`: la carta de presentación de Juanma con foto opcional y firma, más los tres pasos de «Cómo trabajamos».
- `lo-que-cambia`: la tabla «Hoy / Con un sistema», que reemplaza a las secciones de servicios.
- `seo`: metadatos, sitemap, robots, imagen OG y datos estructurados.

### Modified Capabilities
- `landing`: orden y lista de secciones, barra sin numerar, hero nuevo, layout editorial, una sola acción, movimiento, contenido visible sin JS, lima solo en el CTA de WhatsApp y pie. Sale la nota firmada, que pasa a `quien-soy`.
- `selector-hero`: el titular, la bajada y el CTA nuevos. Sale el carrusel y salen las redes del hero.
- `casos`: formato Antes → Qué armé → Qué cambió, bloques anchos, sin «Ver más» y con testimonio y cifra solo si están cargados.
- `contacto`: el cierre «¿Qué hacés hoy a mano?», las redes solo en el pie y en texto, WhatsApp centralizado con mensajes por contexto (base y charla), y el flotante se conserva.
- `preguntas`: seis preguntas nuevas, con «¿Cuánto sale?» y «¿Cuánto tarda?» respondidas sin precios ni plazos cerrados.
- `proceso`: «Cómo trabajamos» en tres pasos de texto dentro de «Quién soy». Sale «Lo que hago / Lo que no hago». La regla de «sin plazos ni precios» se mantiene, salvo los rangos de «¿Cuánto tarda?» y la charla «sin costo».
- `marca`: la lima pasa a ser exclusiva del CTA de WhatsApp, la itálica solo en el hero, no hay números grandes y la mono queda sin uso en el índice.
- `conectado`: **se elimina** y su papel pasa a `lo-que-cambia`.
- `servicios`: **se elimina** y su papel pasa a `lo-que-cambia`.

## Impact

- **Código (`web/`):**
  - Se reescriben `Hero`, `Casos`, `Preguntas`, `Contacto` (pasa a ser el cierre), `Footer`, `Header` y `404`.
  - Componentes nuevos: `LoQueCambia`, `PrimerPaso` y `QuienSoy`, que absorbe a `Nota` y a `ComoTrabajo`.
  - Se borran `CarruselHero`, `Conectado`, `QueHago`, `Nota`, `ComoTrabajo`, `Redes`, que pasa a un link de texto en el pie, y `data/temas.ts`.
  - Cambian `sitio.ts`, que suma los mensajes de WhatsApp (base y charla), `lib/whatsapp.ts`, `content.config.ts` (casos: `antes`, `queArme`, `queCambio` y `testimonio`), los dos `.md` de casos, `Base.astro` (SEO y JSON-LD) y `astro.config` (sitemap).
- **Dependencias:** se suma `@astrojs/sitemap`, que genera `sitemap-index.xml` en el build. No hay otras.
- **Tests:** cambia la guardia de frases prohibidas en `tests/copy.test.mjs` (ver las decisiones abiertas en design.md), se borra `temas.test.mjs` y se suman tests de «un solo CTA» y «sin servicios repetidos».
- **Docs:** `docs/specs/01-marca.md`, `02-contenido.md`, `03-arquitectura.md` (registro de decisiones), `04-calidad.md` y `docs/pendientes-juanma.md`.
- **Publicación:** cada merge a `main` publica en Cloudflare Pages. Ningún `[[FALTA]]` ni `TODO` puede verse en producción. Los huecos se marcan solo en el servidor de desarrollo y en producción el bloque no se dibuja.
