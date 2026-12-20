## MODIFIED Requirements

### Requirement: Titular desde el problema del visitante
El h1 del hero SHALL ser «Dejá de hacer a mano lo que puede hacerse solo.» (la itálica de acento, si se usa, solo en una parte de este titular), seguido de la bajada «Soy Juanma. Hace más de 7 años armo sistemas para empresas grandes. Ahora hago lo mismo para negocios como el tuyo: turnos, pedidos, consultas y números, ordenados y funcionando solos.» («más de 7 años» sale de `sitio.experiencia`; el nombre de una empresa solo se agrega si Juanma lo confirma) y el botón de WhatsApp «Contame qué hacés a mano →».

#### Scenario: Primera pantalla
- **WHEN** se abre la página
- **THEN** el titular habla de lo que le pasa a quien entra y el botón de WhatsApp se ve sin scrollear

#### Scenario: Empresa no confirmada
- **WHEN** Juanma no confirmó que puede nombrar a una empresa
- **THEN** la bajada no nombra ninguna

### Requirement: Datos de confianza y contacto directo en el hero
El hero SHALL mostrar, debajo de la acción y en texto chico, la línea «Trabajo para todo el país, 100% remoto. Te atiendo yo, no un call center.» (la ciudad solo si Juanma la confirma) y la foto real de Juanma cuando esté cargada. MUST NOT mostrar las redes, tildes de beneficios, testimonios, logos ni cifras no confirmadas.

#### Scenario: Hero en 360 px
- **WHEN** se ve el hero en un celular de 360 px
- **THEN** el botón de WhatsApp mide al menos 44 px de alto, la foto (si hay) va arriba y chica, y no hay redes ni tildes

### Requirement: Sin selector interactivo ni panel fijo
La página MUST NOT tener un selector de chips, un panel fijo con vista previa ni un carrusel en el hero; MUST NOT mostrar mockups de interfaz inventados en ninguna parte (solo capturas reales).

#### Scenario: Sin JavaScript
- **WHEN** el JavaScript está desactivado
- **THEN** el hero se ve y funciona igual

#### Scenario: Revisión de imágenes
- **WHEN** se revisan las imágenes e ilustraciones de la página
- **THEN** todas son fotos o capturas reales, o el logo y la firma

## REMOVED Requirements

### Requirement: Carrusel «Lo que puedo armar» pausable y sin movimiento forzado
**Reason**: El carrusel muestra mockups inventados y repite los servicios que ya explica «Lo que cambia».
**Migration**: Se borra `CarruselHero.astro`; las soluciones quedan solo en `lo-que-cambia`.
