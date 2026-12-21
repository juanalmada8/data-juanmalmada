# Design

## Context

- **El sitio publicado** es la landing de `2026-12-20-landing-una-pagina`, que ya está archivado y es la base de estos deltas. Corre en Astro 7 estático y Cloudflare Pages publica cada merge a `main`, así que lo que entra a `main` queda en producción.
- **Las tarjetas ya están en el código:** las secciones viven en `web/src/components/secciones/`, los datos en `web/src/data/sitio.ts` y los casos son una content collection con el esquema en `web/src/content.config.ts`.
- **Hay contenido que queda en blanco:** la aparición al scrollear usa `.js [data-aparece] { opacity: 0 }` en `base.css`, y por eso las capturas de página completa salen vacías.
- **Los tokens no cambian:** la paleta, las tipografías y los assets de marca (`web/public/brand/`: logo, ícono, `firma-*.svg`, `og-default.png`) se quedan como están. Lo que cambia es cómo se usan.
- **Fuentes del brief:** dos mensajes de Juanma del 2026-12-20. El segundo manda sobre el primero, y los dos mandan sobre las specs y sobre las decisiones anteriores del chat (AGENTS.md: «gana el chat»).

## Goals / Non-Goals

**Goals:**
- Pasar a un layout editorial, sin cambiar la paleta, las tipografías ni el logo.
- Que nada que falte confirmar pueda verse en producción.
- Borrar el código sin uso en el mismo cambio. No quedan componentes huérfanos.

**Non-Goals:**
- Analítica por clic. Queda opcional, y si se suma va en otro cambio con Cloudflare Web Analytics, que no pone cookies ni banner.
- El mail con dominio propio, porque depende de la tarea 1.7 del roadmap. Acá solo se centraliza la constante.
- Un formulario de contacto o el backend.

## Decisions

1. **Marcadores solo en desarrollo.**
   - El componente `Falta.astro` se dibuja solo si `import.meta.env.DEV`. En el build de producción, el bloque que depende de un dato faltante no se dibuja, sea foto, testimonio, «Qué cambió» o el «Antes» de Staffy.
   - Un test recorre `dist/` y falla si encuentra `[[FALTA` o `TODO`.
   - *Alternativa descartada:* marcadores visibles siempre, como hasta ahora. Rompería la regla de no publicar con `[[FALTA]]`, porque cada merge publica.

2. **Contenido visible sin depender del JS.**
   - Se saca `data-aparece` de todo el sitio.
   - *Alternativa:* invertir la lógica (visible por defecto y animar solo lo que entra al viewport después de cargar). Suma JS y riesgo de parpadeo para un efecto que el brief no pide.

3. **WhatsApp y contacto centralizados** en `web/src/data/sitio.ts`:
   - `contacto.mail`, `contacto.instagram`, `contacto.linkedin` y `whatsapp.numero`.
   - `whatsapp.mensajes.base` y `whatsapp.mensajes.charla`.
   - `lib/whatsapp.ts` sigue sin imports, porque lo usa el test, y recibe el mensaje.
   - Un componente `BotonWhatsApp.astro` tiene la única definición del estilo lima, con las props `texto`, `mensaje` y `tamaño`.
   - Un test cuenta los `.boton-wa` del HTML (como mucho cinco más el flotante) y verifica que ningún otro elemento use `var(--lima)`.

4. **El esquema de casos pasa a `antes`, `queArme` y `queCambio`** en lugar de `partes`. Son rótulos fijos y el componente los dibuja siempre en el mismo orden.
   - `antes` y `queCambio` son opcionales. `queArme` es obligatorio.
   - *Alternativa:* conservar `partes` con títulos libres. Ya generó dos formatos distintos entre Oral y Staffy.

5. **Los textos largos viven en `docs/specs/02-contenido.md`** y los componentes los copian literalmente: las cinco filas, las seis preguntas, la carta y los tres pasos. Las specs remiten al doc para no duplicar.
   - La guardia de copy de `tests/copy.test.mjs` se actualiza:
     - **Sale** `gratis|sin costo`. Juanma los pide de forma explícita en el segundo mensaje («sin costo» de la charla, «Primero charlamos (gratis)»), y eso revierte la regla del 2026-11-15.
     - **Siguen** prohibidos los plazos de respuesta, `Belgrano` y `consultorios` como público.
     - **Se suman** `dashboard|plataformas?|soluciones` en el texto visible y un patrón de montos (`\$\s?\d`).
   - Se borra `temas.test.mjs`.

6. **Fotos de Juanma:** van en `web/src/assets/juanma/hero.jpg` y `carta.jpg`, procesadas con `<Image>` en AVIF y WebP. La del hero lleva `loading="eager"` y `fetchpriority="high"`.
   - El componente detecta si el archivo existe con `import.meta.glob` y, si falta, el layout queda en una columna.
   - Se cambian las rutas `/public/juanma-*.jpg` del brief para que Astro optimice las imágenes.

7. **SEO:**
   - Se suma `@astrojs/sitemap`, que genera `sitemap-index.xml` y excluye la 404. Es la integración oficial y evita mantener el XML a mano.
   - `public/robots.txt` es estático.
   - El JSON-LD se arma en `Base.astro` con los datos de `sitio.ts`.
   - La OG sigue siendo `og-default.png` hasta que haya foto. Después se genera `og.jpg` de 1200×630 con el logo, el h1 y la foto, como asset estático que arma Juanma o que se arma con su ok.

8. **Barra:**
   - Lleva tres enlaces de texto (Casos · Quién soy · Preguntas) y el botón «Escribime».
   - Por debajo de 768 px, los enlaces de texto se ocultan y quedan el logo y «Escribime». No hay menú hamburguesa, porque con tres anclas y una página corta no hace falta.
   - Se borra la lógica de progreso de `Header.astro`.

9. **Itálica una sola vez:** solo en el h1 del hero («a mano» o «solo», a elegir en pantalla). Ningún h2 lleva itálica.

10. **Método de trabajo:** el de siempre, Opus planifica y Sonnet aplica. Se trabaja por etapas en una rama `feat/rediseno-organico`, con capturas a 1280 y 390 px al cerrar cada etapa (y a 768 al final). Hay un PR al terminar y no se mergea sin el ok de Juanma.

## Decisiones tomadas sobre lo que el brief deja abierto

Están aplicadas así en las specs. Si Juanma dice otra cosa, se cambia la spec antes de implementar.

| # | Tema | Brief | Cómo queda | Por qué |
|---|---|---|---|---|
| A | Mercado Libre en la bajada | «CONFIRMAR» | No se nombra ninguna empresa. | Regla de no inventar datos. Se agrega cuando lo confirme. |
| B | General Belgrano | «CONFIRMAR» | No se nombra la ciudad: «Trabajo para todo el país, 100% remoto». | Juanma lo había descartado el 2026-11-15. |
| C | Foto de Juanma | Foto en el hero y en la carta | Opcional: sin foto el layout queda en una columna. | En noviembre había dicho «sin foto». Ahora la pide, pero el archivo no existe. |
| D | «Antes» de Oral | «Por WhatsApp y teléfono… los olvidos eran comunes» | «Los turnos se coordinaban por mensaje de texto y con una agenda en papel.» | Es lo que Juanma contó en el chat. Los «olvidos» no están confirmados. |
| E | «El primero lo hice para mi hermana» | Opcional | No va. | Falta su sí, y en el chat habló del celular de su mamá. Hay que aclarar quién era. |
| F | Línea «¿Lo tuyo es otra cosa?» debajo de la tabla | Se mantiene | Se mantiene, pero se recomienda sacarla. | El subtítulo nuevo de la sección ya dice «Si hoy lo hacés a mano, se puede automatizar». Hay que decidirlo en pantalla. |
| G | La carta aprobada el 2026-11-18 | Se reemplaza por el texto del brief | Se usa el texto del brief. | El brief es posterior y lo trae entero. |

## Risks / Trade-offs

- **[Cada merge publica]** → Los marcadores solo se ven en desarrollo, hay un test que busca `[[FALTA`/`TODO` en `dist/` y el PR no se mergea hasta que Juanma revise las capturas.
- **[El hero sin foto puede quedar vacío]** → Con una columna y la tipografía grande se sostiene. Igual se verifica en capturas a 1280 px, con y sin una foto de prueba (solo local, no se commitea).
- **[Se pierde el «prueba temprano» de las capturas en el hero]** → Los casos quedan segundos después de «Lo que cambia», y «o mirá un caso real ↓» lleva directo.
- **[«Sin costo» y «gratis» revierten una regla explícita de noviembre]** → Se aplican porque el segundo mensaje los pide literalmente. Queda anotado en el registro de decisiones de `03-arquitectura.md`.
- **[Borrar `Redes.astro` y los íconos]** → A Juanma le gustaban los íconos de redes en noviembre. El brief los saca de forma explícita: quedan en el historial de git si los quiere de vuelta.

## Migration Plan

1. Rama `feat/rediseno-organico` desde `main`, que incluye este cambio de OpenSpec.
2. Implementar en 5 etapas (ver tasks.md), con capturas al cerrar cada una.
3. PR a `main` con capturas de 390, 768 y 1280. Cloudflare arma la vista previa del PR, y esa URL es la que revisa Juanma.
4. Merge solo con su ok, que publica en el momento.
5. **Rollback:** revertir el merge en `main`. Cloudflare vuelve a publicar la versión anterior en un minuto.

## Open Questions

- El texto final de la imagen OG cuando haya foto. No cambia las specs.
- Qué palabra del h1 lleva la itálica («a mano» o «solo»). Se decide en pantalla.
