## ADDED Requirements

### Requirement: Bloques anchos, uno debajo del otro
La sección `#casos` SHALL titularse «Cosas que ya están funcionando», con el subtítulo «Dos ejemplos de cosas muy distintas. Lo tuyo puede ser otra cosa.», y mostrar cada caso como un bloque ancho, uno debajo del otro, separados por líneas finas, sin pestañas, tarjetas de color ni acordeón. Ningún caso SHALL presentarse como producto.

#### Scenario: Ver los casos
- **WHEN** la persona llega a «Cosas que ya están funcionando»
- **THEN** ve el primer caso con su captura y todo su texto, sin hacer clic, y el segundo debajo

### Requirement: Cierre de casos con la acción
Después del último caso SHALL ir la línea «El próximo puede ser el tuyo.» con el botón de WhatsApp «Contame qué hacés a mano →» (el mismo estilo del hero y el mensaje base).

#### Scenario: Después de los casos
- **WHEN** la persona termina de leer los casos
- **THEN** ve la línea y el botón de WhatsApp, y no hay una tarjeta aparte

## MODIFIED Requirements

### Requirement: Dos casos reales contados en lenguaje claro
Cada caso SHALL contarse con tres partes visibles, siempre con los mismos rótulos: «Antes», «Qué armé» y «Qué cambió». «Qué cambió» SHALL mostrarse solo si Juanma cargó un dato real. Oral: «Antes» es la versión confirmada por Juanma (turnos por mensaje de texto y agenda en papel) y «Qué armé» es «una web donde los pacientes eligen día y horario solos, con confirmación y recordatorio por mail, lista de espera y un panel para que el consultorio cargue su disponibilidad». Staffy: «Antes» queda pendiente de Juanma y «Qué armé» es «un portal de empleo para profesionales IT que conecta candidatos con empresas de Latinoamérica y Estados Unidos, con un primer filtro automático de candidatos y mails automáticos». MUST NOT inventar métricas, resultados ni funciones.

#### Scenario: Contenido de un caso
- **WHEN** se ve un caso
- **THEN** muestra el nombre, el link al sitio, la captura y las partes «Antes» y «Qué armé», más «Qué cambió» si está cargada, todo sin «Ver más»

#### Scenario: Parte sin dato
- **WHEN** a Staffy le falta el «Antes» o a un caso le falta «Qué cambió»
- **THEN** en producción esa parte no se dibuja y en desarrollo se ve `[[FALTA: …]]`

### Requirement: Cada caso se titula por el resultado
El esquema de casos SHALL exigir un campo `resultado` (texto no vacío) que es el título (`h3`) del bloque: «Los pacientes reservan solos.» (Oral) y «Los candidatos llegan ya filtrados.» (Staffy). El nombre del cliente SHALL ir en texto chico arriba del título, junto a un enlace de texto al sitio («oral.com.ar ↗») cuyo nombre accesible contiene el texto visible y avisa que se abre en otra pestaña.

#### Scenario: Título de un caso
- **WHEN** se ve el bloque de Oral
- **THEN** el título es «Los pacientes reservan solos.» y «Oral Odontología Familiar» va en texto chico arriba, con el enlace de texto al sitio

#### Scenario: Caso sin resultado
- **WHEN** a un caso publicado le falta `resultado`
- **THEN** el build falla indicando el archivo y el campo

#### Scenario: Contraste entre casos
- **WHEN** se ven los dos casos
- **THEN** uno es un consultorio local y el otro una plataforma para empresas, sin que ninguno se presente como producto

### Requirement: Capturas reales, arriba y grandes
Cada caso SHALL mostrar sus capturas reales (la de escritorio grande y la del celular superpuesta, de páginas públicas y sin datos de personas) a lo ancho del bloque, que puede salir de la columna de lectura, con texto alternativo descriptivo y carga diferida. Todo el texto del caso SHALL verse sin abrir nada. Si un caso no tiene capturas, en producción MUST NOT publicarse y en desarrollo SHALL mostrar el marcador `[[FALTA: captura de <caso>]]`.

#### Scenario: Caso con capturas
- **WHEN** se ve un caso
- **THEN** la captura de escritorio es grande y real, y el texto completo está a la vista

#### Scenario: Captura faltante
- **WHEN** un caso no tiene capturas
- **THEN** el build de producción no lo muestra y el de desarrollo muestra el marcador

### Requirement: Testimonio y video opcionales
El esquema de casos SHALL admitir `queCambio` (texto), `testimonio` (`texto`, `autor`, `rol`) y `video` (`src` dentro de `public/` y `poster`) como campos opcionales. Cada uno SHALL mostrarse solo si el caso lo trae: «Qué cambió» como tercera parte, el testimonio como `<blockquote>` con `<cite>` y el video con `<video controls preload="none" poster>`, sin reproducción automática. MUST NOT inventarse ni mostrarse contenido de relleno en producción.

#### Scenario: Caso sin testimonio ni video
- **WHEN** un caso no trae esos campos
- **THEN** en producción no se dibuja nada para ellos

#### Scenario: Caso con testimonio
- **WHEN** un caso trae `testimonio`
- **THEN** aparece la cita con su autor y rol

### Requirement: Alta de casos sin tocar componentes
Agregar un caso SHALL requerir solo un archivo nuevo de contenido y sus imágenes, y SHALL validarse el esquema en el build.

#### Scenario: Caso nuevo
- **WHEN** se agrega un archivo de caso válido con `publicado: true`
- **THEN** aparece un bloque nuevo sin cambios de código

#### Scenario: Caso incompleto
- **WHEN** a un caso publicado le falta el nombre, el link, el resultado o «Qué armé»
- **THEN** el build falla indicando el archivo y el campo

## REMOVED Requirements

### Requirement: Los casos se ven a la vez, en una fila
**Reason**: Las tres tarjetas en fila se reemplazan por bloques anchos apilados, con la captura como protagonista.
**Migration**: Reemplazado por «Bloques anchos, uno debajo del otro» y «Cierre de casos con la acción» (la tarjeta «El próximo puede ser el tuyo» pasa a ser una línea con el botón).
