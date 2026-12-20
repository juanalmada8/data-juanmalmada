## Purpose

Dar un primer paso concreto y de bajo riesgo para escribirle a Juanma: una charla corta en la que la persona se lleva un plan claro, sin que ningún servicio puntual se presente como producto.

## ADDED Requirements

### Requirement: Sección «Por dónde empezar»
La página SHALL tener una sección `#empezar` sobre fondo pino, la única de tono comercial, con la etiqueta chica «Primer paso», el h2 «Una charla de 30 minutos, sin costo» y el texto: «Me contás cómo funciona tu negocio hoy y qué te está comiendo tiempo. Te digo qué automatizaría primero, cómo lo haría y cuánto saldría aproximadamente. Si no tiene sentido hacer nada, también te lo digo.»

#### Scenario: Llegar a la sección
- **WHEN** la persona llega a «Por dónde empezar»
- **THEN** ve la etiqueta, el título y el texto sobre fondo pino, con contraste AA

### Requirement: Qué se lleva de la charla
Debajo del texto SHALL ir una lista simple con guiones (no tildes ni íconos): «Sin compromiso y sin vueltas», «Sin palabras técnicas» y «Te llevás un plan claro, aunque no trabajemos juntos».

#### Scenario: Lista
- **WHEN** se ve la lista
- **THEN** tiene tres ítems con guiones y ninguno usa la lima

### Requirement: Botón «Quiero mi charla»
La sección SHALL cerrar con el botón de WhatsApp «Quiero mi charla →», que abre el chat con el mensaje precargado «Hola Juanma, quiero la charla de 30 minutos. Mi negocio es: », definido en el archivo central de mensajes.

#### Scenario: Tocar el botón
- **WHEN** la persona toca «Quiero mi charla →»
- **THEN** se abre WhatsApp en otra pestaña con ese mensaje ya escrito

### Requirement: Sin precios en la sección
La sección MUST NOT mostrar precios, tarifas ni planes. «Sin costo» se refiere solo a la charla.

#### Scenario: Revisión del copy
- **WHEN** se lee la sección
- **THEN** no hay montos ni nombres de planes
