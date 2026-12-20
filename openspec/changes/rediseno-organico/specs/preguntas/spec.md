## MODIFIED Requirements

### Requirement: Preguntas que me hacen siempre
La página SHALL tener, entre «Quién soy» y el cierre, una sección `#preguntas` titulada «Preguntas que me hacen siempre» con un acordeón de `<details>`/`<summary>` nativo, todo cerrado al inicio, en la columna de lectura, con las preguntas separadas por líneas finas (sin cajas). Las seis preguntas y sus respuestas SHALL ser las de `docs/specs/02-contenido.md`: «¿Cuánto sale?», «¿Tengo que saber de tecnología?», «Ya uso planillas o un sistema. ¿Hay que tirar todo?», «¿Qué pasa si después algo no anda?», «¿Trabajás con gente de cualquier parte del país?» y «¿Cuánto tarda?». Las respuestas MUST NOT traer montos; los plazos solo como rango («desde unos días… hasta algunas semanas»).

#### Scenario: Estado inicial
- **WHEN** se abre la página
- **THEN** las seis preguntas se ven y todas las respuestas están cerradas

#### Scenario: ¿Cuánto sale?
- **WHEN** la persona abre «¿Cuánto sale?»
- **THEN** lee que depende de lo que necesite, que primero charlan (gratis) y que después recibe una propuesta por escrito por etapas con el precio de cada una, sin montos

#### Scenario: Sin JavaScript
- **WHEN** el JavaScript está desactivado y la persona toca o activa con el teclado una pregunta
- **THEN** su respuesta se abre y el marcador cambia

#### Scenario: Teclado y foco
- **WHEN** la persona navega con Tab
- **THEN** cada pregunta recibe el foco con un anillo visible y mide al menos 44 px de alto

#### Scenario: Movimiento reducido
- **WHEN** el sistema pide movimiento reducido
- **THEN** las respuestas abren sin animación
