## ADDED Requirements

### Requirement: Una sola página editorial de siete bloques
El sitio SHALL ser una única página con, en este orden: hero, «Lo que cambia en el día a día» (`#lo-que-cambia`), casos (`#casos`), «Por dónde empezar» (`#empezar`), «Quién soy» (`#quien-soy`, con «Cómo trabajamos» adentro), preguntas (`#preguntas`) y el cierre (`#contacto`), más el pie. MUST NOT tener páginas internas, modales ni formularios.

#### Scenario: Orden de las secciones
- **WHEN** se recorre la página de arriba hacia abajo
- **THEN** los bloques aparecen en ese orden y no hay ningún otro

#### Scenario: Ruta interna
- **WHEN** alguien abre `/proyectos/oral` o cualquier ruta que no sea la home
- **THEN** ve la página 404 del sitio

### Requirement: Barra fija con tres enlaces y «Escribime»
La página SHALL tener una barra fija pino con el logo a la izquierda, los enlaces de texto Casos · Quién soy · Preguntas (sin números, sin tramos de progreso) y, a la derecha, el botón de WhatsApp «Escribime». En pantallas angostas los enlaces de texto SHALL poder ocultarse, y el logo y «Escribime» SHALL seguir visibles sin cortarse a 360 px.

#### Scenario: Escritorio
- **WHEN** el ancho es de 1024 px o más
- **THEN** se ven el logo, los tres enlaces en un renglón y «Escribime», sin números delante

#### Scenario: Celular de 360 px
- **WHEN** el ancho es de 360 px
- **THEN** se ven el logo y «Escribime» completos, y no hay scroll horizontal

#### Scenario: Ir a una sección
- **WHEN** la persona toca un enlace de la barra
- **THEN** la página baja hasta esa sección sin que la barra tape su título

### Requirement: Hero con la persona y una sola acción
El hero SHALL mostrar a la izquierda el h1, la bajada en primera persona, el botón de WhatsApp «Contame qué hacés a mano →», un link de texto (no botón) «o mirá un caso real ↓» a `#casos` y una línea chica de confianza; a la derecha, la foto real de Juanma con bordes suaves, sin recorte circular. En el celular la foto SHALL ir arriba y chica. Sin foto cargada, el hero SHALL quedar en una columna sin hueco.

#### Scenario: Escritorio con foto
- **WHEN** hay foto cargada y el ancho es de 1024 px o más
- **THEN** el texto va a la izquierda y la foto a la derecha

#### Scenario: Sin foto
- **WHEN** no hay foto cargada en el build de producción
- **THEN** el hero se ve en una columna, sin marcador ni recuadro vacío

### Requirement: Una sola acción principal
El único botón principal de la página SHALL ser el de WhatsApp, con el mismo estilo (lima, texto pino) en todas sus apariciones: barra, hero, cierre de casos, «Por dónde empezar» y cierre final, más el flotante del celular. Ningún otro botón MUST tener ese estilo ni competir con él; los demás enlaces SHALL ser de texto.

#### Scenario: Conteo de botones
- **WHEN** se cuentan los botones lima de la página en escritorio
- **THEN** son como mucho cinco y todos abren WhatsApp

#### Scenario: Otros enlaces
- **WHEN** se mira «o mirá un caso real», los links a los sitios de los casos y las redes del pie
- **THEN** son enlaces de texto, no botones

### Requirement: Ningún servicio se explica dos veces
Cada tipo de solución (turnos y pedidos, asistente que contesta, todo en un lugar, papeles que se generan solos, números en el celular, reportes, web) SHALL explicarse una sola vez, en «Lo que cambia en el día a día». La página MUST NOT tener carruseles de servicios, grillas de tarjetas de servicios ni tarjetas de dolores.

#### Scenario: Revisión del copy
- **WHEN** se lee la página completa
- **THEN** cada solución aparece descrita en una sola sección

### Requirement: Jerarquía con tipografía, aire y líneas finas
El layout SHALL ser editorial: una columna de lectura de unos 680 px alineada a la izquierda (las imágenes pueden salir de ella), con la jerarquía dada por tipografía y espacio y con separadores de línea fina en lugar de tarjetas. MUST NOT haber grillas de tarjetas de colores, gradientes, íconos decorativos, emojis ni etiquetas numeradas sobre los títulos. Ningún texto pensado para leerse SHALL medir menos de 13 px.

#### Scenario: Inspector
- **WHEN** se revisa la página en escritorio
- **THEN** no hay grillas de tarjetas de colores ni íconos decorativos, y las filas y preguntas se separan con líneas finas

### Requirement: Contenido visible siempre
Todo el contenido SHALL estar visible por defecto: si hay aparición al scrollear, MUST NOT arrancar con el contenido oculto cuando no hay JavaScript, cuando se pide movimiento reducido ni en una captura de página completa.

#### Scenario: Captura de página completa
- **WHEN** se saca una captura de página completa sin scrollear antes
- **THEN** todas las secciones se ven con su contenido, sin bloques en blanco

#### Scenario: Sin JavaScript
- **WHEN** el JavaScript está desactivado
- **THEN** todo el texto y las imágenes se ven

### Requirement: Cifras, testimonios y fotos solo confirmados
Las cifras de resultados, los testimonios, las fotos y los nombres de empresas SHALL salir solo de datos confirmados por Juanma y cargados en los archivos de datos. La página MUST NOT mostrar precios. Si un dato falta, el elemento que lo usa MUST NOT dibujarse en el build de producción, y en el servidor de desarrollo SHALL mostrar el marcador `[[FALTA: …]]`.

#### Scenario: Testimonio no cargado
- **WHEN** un caso no tiene testimonio cargado y se corre el build
- **THEN** la página publicada no muestra la cita ni ningún `[[FALTA` o `TODO`

#### Scenario: Desarrollo
- **WHEN** se abre el servidor de desarrollo con un dato faltante
- **THEN** se ve el marcador `[[FALTA: …]]` en su lugar

## MODIFIED Requirements

### Requirement: El mensaje se entiende en 5 segundos
El hero SHALL mostrar el titular «Dejá de hacer a mano lo que puede hacerse solo.», la bajada y el botón «Contame qué hacés a mano →» en la primera pantalla del celular, seguido del link de texto «o mirá un caso real ↓» que lleva a `#casos`; «Un solo proveedor, todo el sistema.» queda como lema del pie.

#### Scenario: Celular de 390×844
- **WHEN** se abre la página en un viewport de 390×844 sin scrollear
- **THEN** se ven la barra, el titular, la bajada y el botón de WhatsApp

#### Scenario: Celular chico de 360×640
- **WHEN** se abre la página en un viewport de 360×640 sin scrollear
- **THEN** se ven el titular y el botón de WhatsApp, y el resto puede continuar debajo

### Requirement: Nada limita el tipo de proyecto
Ningún texto SHALL afirmar ni sugerir que Juanma hace un solo tipo de proyecto ni para un solo tamaño de cliente (del comercio de barrio a la empresa grande); ningún servicio puntual SHALL dominar la página ni presentarse como producto, y la página SHALL invitar a escribir aunque lo suyo sea otra cosa.

#### Scenario: Revisión del copy
- **WHEN** se lee todo el texto visible de la página
- **THEN** no hay frases como «solo hago…», «me especializo en turnos» ni una sección dedicada a un solo servicio

### Requirement: El hero llena la primera pantalla
En escritorio el hero SHALL entrar entero en la primera pantalla debajo de la barra. Las demás secciones SHALL tener su alto natural. Cada enlace de la barra SHALL dejar la sección justo bajo la barra. La página MUST NOT mover el scroll por su cuenta (sin imanes de scroll).

#### Scenario: Ventanas de 1470×780, 1440×800, 1366×640 y 1920×950
- **WHEN** se abre la página a cualquiera de esos tamaños (y a 1280×720) sin scrollear
- **THEN** el hero se ve completo, sin contenido cortado abajo

#### Scenario: Ir a una sección desde el índice
- **WHEN** la persona toca un enlace de la barra
- **THEN** el título de esa sección queda visible justo bajo la barra

### Requirement: Movimiento sobrio
La página SHALL limitar el movimiento a un hover sutil en enlaces y botones (y, si queda, una aparición suave que respete «Contenido visible siempre»), y SHALL apagarlo con `prefers-reduced-motion: reduce`. MUST NOT haber carruseles ni elementos que se muevan solos.

#### Scenario: Movimiento reducido
- **WHEN** el sistema pide movimiento reducido
- **THEN** no hay animaciones y todo el contenido es visible desde el principio

### Requirement: Funciona sin JavaScript
Todo el contenido SHALL leerse sin JavaScript y todos los enlaces de WhatsApp SHALL funcionar; el JavaScript solo puede agregar el comportamiento del botón flotante y mejoras que no oculten nada.

#### Scenario: JavaScript desactivado
- **WHEN** se abre la página sin JavaScript
- **THEN** se ven las secciones completas, las preguntas abren y cierran, y los botones de WhatsApp funcionan

### Requirement: Rendimiento y accesibilidad
La página SHALL alcanzar al menos 95 en Rendimiento, Accesibilidad, Buenas prácticas y SEO en Lighthouse móvil, cumplir contraste AA (también el texto chico sobre salvia), tener foco visible, `alt` descriptivo en fotos y capturas, y no sumar librerías de UI, carrusel ni animación.

#### Scenario: Medición
- **WHEN** se corre Lighthouse móvil sobre el build
- **THEN** las cuatro categorías son 95 o más

#### Scenario: Peso del JavaScript
- **WHEN** se mide el JavaScript de la página comprimido
- **THEN** es menor a 15 kB

### Requirement: Titulares de pocos renglones
Todo `h1` y `h2` SHALL ocupar dos renglones o menos desde 768 px (a 768, 1024, 1440 y 1920 px) y tres o menos en el celular; el h1 del hero puede llegar a cuatro renglones por debajo de 768 px.

#### Scenario: Cierre de contacto
- **WHEN** se ve el título del cierre
- **THEN** es «¿Qué hacés hoy a mano?» en dos renglones o menos

### Requirement: La lima como acento escaso
La lima SHALL usarse solo en el botón de WhatsApp (barra, hero, cierre de casos, «Por dónde empezar», cierre y flotante) y MUST NOT usarse en títulos, fondos de secciones, tildes, pastillas, ilustraciones ni ningún otro elemento.

#### Scenario: Medición
- **WHEN** se buscan usos de la variable de la lima en los componentes
- **THEN** solo aparece en el estilo del botón de WhatsApp

## REMOVED Requirements

### Requirement: Una sola página de ocho secciones
**Reason**: El orden y la lista de secciones cambian con el rediseño (se van «Todo conectado», «Qué resuelvo» y la nota; entran «Lo que cambia», «Por dónde empezar» y «Quién soy»).
**Migration**: Reemplazado por «Una sola página editorial de siete bloques».

### Requirement: Barra fija con índice numerado
**Reason**: La navegación numerada con tramos de progreso se lee como plantilla.
**Migration**: Reemplazado por «Barra fija con tres enlaces y "Escribime"».

### Requirement: Hero pino con bajada en un párrafo y carrusel de soluciones
**Reason**: El carrusel de mockups, los tildes y las redes del hero salen; entra la foto real y una sola acción.
**Migration**: Reemplazado por «Hero con la persona y una sola acción» y por los requisitos de `selector-hero`.

### Requirement: Metadatos y vista previa al compartir
**Reason**: Los metadatos crecen (sitemap, robots, JSON-LD) y pasan a su propia capacidad.
**Migration**: Ver la capacidad `seo`.

### Requirement: Sin adornos que no dicen nada
**Reason**: Prohibía las líneas finas, que ahora son el separador principal del layout editorial.
**Migration**: Reemplazado por «Jerarquía con tipografía, aire y líneas finas».

### Requirement: Contacto y pie entran juntos en una pantalla
**Reason**: El cierre nuevo es un bloque centrado más corto; ya no hace falta forzar el alto.
**Migration**: El pie entero al final queda en `contacto` («El pie se ve entero al final»).

### Requirement: Una nota firmada de Juanma
**Reason**: La nota se convierte en la carta de «Quién soy», con foto y título visible.
**Migration**: Ver la capacidad `quien-soy`.
