## Purpose

Que la página se encuentre en buscadores y se vea bien al compartirla por WhatsApp o redes: metadatos, sitemap, robots, imagen de vista previa y datos estructurados.

## ADDED Requirements

### Requirement: Título y descripción
La página SHALL declarar `lang="es-AR"`, el título «Juanma Almada · Sistemas para que tu negocio funcione solo», una descripción de hasta 160 caracteres basada en la del brief (turnos online, asistentes que contestan por vos, sistemas de gestión y tus números en el celular; ingeniero de datos con más de 7 años; todo el país, 100% remoto) y el enlace canónico a `https://juanmalmada.com/`.

#### Scenario: Metadatos
- **WHEN** se lee el `<head>` del build
- **THEN** están el título, la descripción, el canónico y `lang="es-AR"`

### Requirement: Sitemap y robots
El build SHALL generar un sitemap XML con la home y SHALL publicar `robots.txt` con la línea `Sitemap:` apuntando a él. La 404 MUST NOT figurar en el sitemap.

#### Scenario: Build
- **WHEN** se corre el build
- **THEN** `dist/` tiene el sitemap y `robots.txt`, y la 404 no está en el sitemap

### Requirement: Vista previa al compartir
La página SHALL declarar Open Graph y Twitter card (`summary_large_image`) con una imagen estática de 1200×630 que tenga el logo y el h1, más la foto de Juanma cuando esté cargada.

#### Scenario: Link compartido por WhatsApp
- **WHEN** se comparte el link
- **THEN** la vista previa muestra la imagen, el título y la descripción

### Requirement: Datos estructurados
La página SHALL incluir un JSON-LD `ProfessionalService` con el nombre, la url, `areaServed` «AR», el teléfono y `sameAs` (Instagram y LinkedIn), todo tomado del archivo central de datos.

#### Scenario: Validación
- **WHEN** se pasa la home por un validador de datos estructurados
- **THEN** reconoce un `ProfessionalService` sin errores
