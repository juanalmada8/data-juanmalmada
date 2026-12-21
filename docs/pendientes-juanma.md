# Pendientes de Juanma

Cosas que **solo Juanma puede decidir o proveer**. Los agentes no las resuelven inventando: dejan un marcador
`[[FALTA: …]]` en el sitio y suman la pregunta acá. Al responder, mové la respuesta a la spec que corresponda
y sacala de esta lista.

## Del rediseño (2026-12-20)

Nada de esto se publica a medias: si falta el dato, el bloque no aparece en la web publicada (en tu servidor local ves `[[FALTA: …]]`).

- [ ] **Foto(s) tuyas**: `web/src/assets/juanma/hero.jpg` (hero) y `carta.jpg` (carta «Quién soy»; si solo hay una, se usa en las dos). También se aceptan en `web/public/juanma-hero.jpg` y `juanma-carta.jpg` (sin optimizar: pasalas ya comprimidas, ~720 px de ancho). Sin foto, el hero y la carta quedan en una columna.
- [ ] **¿Se puede nombrar a una empresa grande** en la bajada del hero («…para empresas grandes como X»)? Hasta que lo confirmes no se nombra ninguna.
- [ ] **¿Nombrás General Belgrano?** Hoy la web dice solo «todo el país, 100% remoto».
- [ ] **Qué cambió, con un número o un hecho real**, de Oral y de Staffy (campo `queCambio` de cada caso). Y la frase de cada cliente (`testimonio`).
- [ ] **Confirmar el «Antes» de Staffy** (campo `antes` de `staffy.md`): hoy dice «Las búsquedas y los candidatos se manejaban a mano, entre mails y planillas.», puesto por pedido tuyo el 2026-12-20; ajustalo si no es exacto.
- [ ] **«El primero lo hice para mi hermana, que es odontóloga»**: el brief lo propone como opcional. No está en la web; en el chat habías hablado del celular de tu mamá. Decime cuál es la historia y si querés contarla.
- [ ] **Mail con dominio propio** (`hola@juanmalmada.com`, tarea 1.7): hoy es el Gmail; se cambia en `web/src/data/sitio.ts`.
- [ ] **Imagen para compartir** (1200×630 con el logo, el titular y tu foto): hoy se usa `og-default.png` de la marca, que todavía tiene el diseño viejo (lima, pastillas «web y apps · datos · nube»). Es lo primero que ve quien recibe tu link; conviene rehacerla apenas esté la foto.
- [ ] **Capturas de los casos**: la de Oral muestra «General Belgrano» en la dirección del consultorio (es el sitio de ellos, pero la web no nombra la ciudad) y la de Staffy muestra «51 vacantes activas», un número que se desactualiza. ¿Las recortamos o las reemplazamos?
- [ ] **«Negocios que mueven miles de operaciones por día»** (la carta): es texto tuyo del 2026-12-20; confirmá que es cierto para los sistemas en los que trabajaste.
- [ ] **Analítica por clic en WhatsApp** (opcional, otro cambio): Cloudflare Web Analytics no pone cookies.
- [ ] **Revisá en pantalla** el rediseño completo (tarea 5.8 de `openspec/changes/rediseno-organico`) y la línea «¿Lo tuyo es otra cosa?» de «Lo que cambia», que recomiendo sacar.

## Decisiones abiertas

1. **Dirección de correo.** Propuesta: `hola@juanmalmada.com`. Lo vemos más adelante (tarea 1.7).
2. **Cuentas para el deploy.** Cloudflare Pages ya está conectado al repo: para el corte (2.10) alcanza con cambiar la config
   en el dashboard. Para la API (Cloud Run) hace falta una cuenta de Google Cloud con facturación activada (tier gratis, pero pide tarjeta).

## Para más adelante (no bloquean)

- **Tiempos de entrega** («una web simple: 2–3 semanas»). Mientras no estén, «Cómo trabajo» no muestra tiempos.
- **Demos vivas** (un turnero o un tablero de ejemplo que se pueda probar en la web). Ideas sueltas, sin apuro.

## Contenido

- [x] **Capturas de Oral y de Staffy**: cargadas el 2026-11-15 desde las páginas públicas (portada en escritorio y celu; listado de vacantes de Staffy
  en celu). La de Oral en celu es la portada, no el paso de reserva: ese paso muestra los nombres de las profesionales. Revisá que te gusten;
  están en `web/src/assets/casos/` y se referencian en `web/src/content/casos/<caso>.md`.
- [ ] **¿Facturás (monotributo o responsable inscripto)?** Mostrarlo da confianza en Argentina; si querés, va en el pie o en «Preguntas». No lo puse sin tu confirmación.
- [ ] **Testimonios**: con nombre, rubro y ciudad del cliente funcionan mejor (ver también el pendiente de las dos frases de clientes, justo abajo).
- [ ] **Dos frases de clientes** (una de Oral y una de Staffy), con nombre, rol y permiso para publicarlas. Van en `testimonio` de cada caso.
- [ ] **Un video de pantalla de 30 s** de Oral: alguien saca un turno y aparece en el panel (sirve grabado con el celular). Va en `video`.
- [ ] **Precio del plan mensual** (no va en la web, pero lo vas a necesitar para la propuesta): qué incluye y cuánto sale.
- [ ] **Oral, si querés contarlo con más calor**: que es el consultorio de tu mamá y que antes los turnos llegaban a su celular. Hoy la web lo dice sin nombrarla; contarlo es decisión tuya.
- [ ] **Integraciones que hacés de verdad** (WhatsApp, Mercado Pago, Google Calendar, CRM…): si me las decís, las nombro en las tarjetas; da confianza local. No las puse sin tu confirmación.
- [ ] **Datos legales en el pie** (nombre completo, ciudad, CUIT si querés): en Argentina tranquiliza a quien desconfía; la competencia local lo muestra. Decisión tuya.
- [ ] Confirmar la URL de Instagram (se asume `instagram.com/almadaortiz.dev`).
- [ ] **Otros proyectos para «Cosas que armé»** (estilo Etch: una línea cada uno, de rubros distintos; propios o internos, sin nombres de
  empresas). Con 5 o 6 líneas la web comunica «hago lo que sea» sin un titular. No se inventan. Se cargan en
  `web/src/data/proyectos.ts`; mientras esté vacío, la grilla no se muestra.
- [ ] **Dos tonos nuevos, mezclas de tu paleta** (propuesta): `--papel` (crema + 30 % salvia) para una tarjeta y `--musgo-hondo` (musgo + 40 % pino) para dos tarjetas y el marco «años de oficio» del hero, porque crema sobre musgo puro no llega a 4.5:1. Confirmar o pedir otra cosa.
- [ ] **Integraciones que hacés de verdad** (WhatsApp, Mercado Pago, Google Calendar…) para un bloque «funciona con lo que ya usás».
- [ ] Más casos reales: clínicas y empresas de RRHH (hay experiencia, falta elegir qué contar).
- [ ] Si «Fuera del código» (hockey, cocina, rock nacional, viajes) vuelve en otra versión: hoy quedó afuera por el tope de 5 secciones.

## Resuelto (2026-10-10)

Stack, hosting y mail (ver `03-arquitectura.md`) · el sitio actual lo sirve Cloudflare Pages desde la raíz de `main` · «más de 8 años» (2026-10-27 decía 7; corregido el 2026-12-21) · dominio principal juanmalmada.com · titular «Todo el sistema, un solo proveedor.» · no se nombran empresas · perfiles con experiencia:
clínicas y RRHH · todo a presupuesto · canales: WhatsApp, Instagram, mail · respuesta (quitado el 2026-11-15: ya no se promete un plazo) ·
sin foto · assets de marca completos · Instagram `almadaortiz.dev`.
