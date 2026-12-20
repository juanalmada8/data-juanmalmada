## ADDED Requirements

### Requirement: Cierre «¿Qué hacés hoy a mano?»
La sección `#contacto` SHALL ser un bloque final sobre fondo pino, centrado, con el h2 «¿Qué hacés hoy a mano?», el texto «Contámelo en un mensaje y te digo cómo lo resolvería. Sin compromiso.», el botón de WhatsApp «Escribime por WhatsApp →» y, debajo en texto chico, «¿Preferís mail?» con el mail como enlace `mailto:`.

#### Scenario: Llegar al cierre
- **WHEN** la persona llega al final de la página
- **THEN** ve el título, el texto, un solo botón (WhatsApp) y el mail como enlace de texto

### Requirement: WhatsApp a un clic
Desde cualquier punto de la página, abrir WhatsApp SHALL requerir un clic: el botón «Escribime» de la barra está siempre visible y, en el celular, también el flotante.

#### Scenario: Desde la mitad de la página
- **WHEN** la persona está leyendo «Quién soy» y toca «Escribime» en la barra
- **THEN** se abre WhatsApp con el mensaje base

### Requirement: El pie se ve entero al final
Al llegar al final de la página en cualquier tamaño, el pie SHALL verse completo.

#### Scenario: Final de la página
- **WHEN** se baja hasta el final en celular o escritorio
- **THEN** el pie se ve entero, sin cortarse ni quedar tapado por el flotante

## MODIFIED Requirements

### Requirement: Mensaje de WhatsApp precargado con el tema
Todos los enlaces de WhatsApp SHALL usar mensajes definidos en un único archivo de datos: el mensaje base («Hola Juanma, vi tu web. Hoy hago esto a mano: ») en la barra, el hero, el cierre de casos, «Contámelo», el cierre y el flotante; y el de la charla («Hola Juanma, quiero la charla de 30 minutos. Mi negocio es: ») en «Por dónde empezar».

#### Scenario: Enlace fuera de las tarjetas
- **WHEN** se abre WhatsApp desde el hero o el cierre
- **THEN** el mensaje es «Hola Juanma, vi tu web. Hoy hago esto a mano: »

#### Scenario: Enlace de la charla
- **WHEN** se abre WhatsApp desde «Quiero mi charla →»
- **THEN** el mensaje es «Hola Juanma, quiero la charla de 30 minutos. Mi negocio es: »

### Requirement: Datos de contacto en un solo lugar
El número de WhatsApp, los mensajes precargados, el mail y los enlaces de Instagram y LinkedIn SHALL definirse en un único archivo de datos, de modo que cambiar el mail (hoy el de Gmail; `hola@juanmalmada.com` cuando exista) se haga en un solo lugar. Los enlaces externos SHALL abrir con `target="_blank"` y `rel="noopener noreferrer"` y avisarlo con un texto `sr-only`.

#### Scenario: Cambio del mail
- **WHEN** se cambia el mail en el archivo de datos
- **THEN** se actualiza en el cierre, el pie y los datos estructurados

### Requirement: Los cuatro canales en el pie
El pie SHALL ser una sola línea (que puede partirse en el celular) con el logo chico, el lema «Un solo proveedor, todo el sistema.», los enlaces de texto Instagram · LinkedIn · Mail y «Argentina · 100% remoto · © {año}», con el año calculado en el build. Instagram, LinkedIn y el mail MUST NOT aparecer en ningún otro lugar de la página (salvo el mail en el cierre), y MUST NOT llevar íconos ni pastillas.

#### Scenario: Pie de página
- **WHEN** se llega al final
- **THEN** se ven el logo chico, el lema, los tres enlaces de texto y «Argentina · 100% remoto · ©» con el año actual

#### Scenario: Redes fuera del pie
- **WHEN** se busca un enlace a Instagram o LinkedIn fuera del pie
- **THEN** no hay ninguno

### Requirement: Botón flotante de WhatsApp
En celular y tablet (menos de 64 rem de ancho) SHALL haber un botón chico fijo abajo a la derecha (fondo lima, texto pino, «WhatsApp», respetando `env(safe-area-inset-bottom)`, de al menos 44 px de alto) que abre WhatsApp con el mensaje base en otra pestaña (`rel="noopener noreferrer"` y aviso solo para lector de pantalla). SHALL aparecer recién después de pasar el hero y esconderse donde ya hay otro botón de WhatsApp a la vista: «Por dónde empezar», el cierre de casos, el cierre y el pie. Sin JavaScript queda siempre visible, con movimiento reducido no tiene transición y en escritorio no se muestra.

#### Scenario: Pasar el hero
- **WHEN** en un celular la persona baja hasta que el hero sale de la pantalla
- **THEN** aparece el botón; sobre el hero no se ve

#### Scenario: Llegar a Contacto
- **WHEN** «Por dónde empezar», el cierre de casos, el cierre o el pie entran en la pantalla
- **THEN** el botón se esconde y deja de poder recibir el foco

#### Scenario: Sin JavaScript
- **WHEN** el JavaScript está desactivado
- **THEN** el botón se ve siempre en celular y tablet

## REMOVED Requirements

### Requirement: Cierre con contacto directo
**Reason**: Las cuatro tarjetas de canales compiten con la acción principal.
**Migration**: Reemplazado por «Cierre "¿Qué hacés hoy a mano?"»; las redes van solo en el pie.

### Requirement: Dos clics hasta WhatsApp o Instagram
**Reason**: Instagram deja de ser una acción; WhatsApp queda a un clic desde cualquier lugar.
**Migration**: Reemplazado por «WhatsApp a un clic».

### Requirement: Sin presentación en el contacto
**Reason**: Ya no hay tarjetas de contacto; la presentación vive en «Quién soy».
**Migration**: Ver `quien-soy` y «Cierre "¿Qué hacés hoy a mano?"».
