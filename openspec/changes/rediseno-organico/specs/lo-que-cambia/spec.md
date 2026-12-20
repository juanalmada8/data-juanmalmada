## Purpose

Explicar en una sola sección, con el lenguaje de quien no sabe de tecnología, qué cambia en el día a día con un sistema: el antes y el después de cada situación típica.

## ADDED Requirements

### Requirement: Tabla «Hoy / Con un sistema»
La sección `#lo-que-cambia` SHALL titularse «Lo que cambia en el día a día», con el subtítulo «Del comercio de barrio a la empresa con cientos de empleados. Si hoy lo hacés a mano, se puede automatizar.», y mostrar siete filas «Hoy» / «Con un sistema» separadas por líneas finas, sin tarjetas, íconos ni botones por fila. Los textos exactos de las siete filas SHALL ser los de `docs/specs/02-contenido.md`.

#### Scenario: Las siete filas
- **WHEN** se lee la sección
- **THEN** cubre, en este orden: turnos o pedidos por WhatsApp, las mismas preguntas, stock y clientes dispersos, presupuestos y papeles a mano, cuánto ganaste a fin de mes, reportes de empresa armados a mano y la web sin mensajes

#### Scenario: Escritorio
- **WHEN** el ancho es de 768 px o más
- **THEN** cada fila muestra «Hoy» y «Con un sistema» lado a lado, separadas de la siguiente por una línea fina

#### Scenario: Celular
- **WHEN** el ancho es menor a 768 px
- **THEN** cada fila apila «Hoy» arriba y «Con un sistema» abajo, con su rótulo visible, sin scroll horizontal

#### Scenario: Lectores de pantalla
- **WHEN** un lector de pantalla recorre la sección
- **THEN** cada par se lee asociado a su rótulo («Hoy», «Con un sistema»)

### Requirement: Sin palabras técnicas
Los textos de la sección MUST NOT usar «dashboard», «plataforma», «soluciones» ni «IA» como gancho; SHALL describir lo que la persona ve o deja de hacer («lo ves en el celular», «un asistente que contesta por vos»).

#### Scenario: Revisión del copy
- **WHEN** se lee la sección
- **THEN** no aparecen esas palabras

### Requirement: Invitación para lo que no está en la lista
Debajo de la tabla SHALL ir una línea de texto normal: «¿Lo tuyo es otra cosa? Si hoy lo hacés a mano, casi seguro que se puede automatizar. Contámelo.», donde «Contámelo» es un enlace de texto a WhatsApp con el mensaje base.

#### Scenario: Tocar «Contámelo»
- **WHEN** la persona toca «Contámelo»
- **THEN** se abre WhatsApp con el mensaje base, y el enlace no tiene estilo de botón
