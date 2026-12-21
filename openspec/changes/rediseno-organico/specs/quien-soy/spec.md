## Purpose

Presentar a Juanma como persona: quién es, qué experiencia trae y cómo trabaja, en formato de carta firmada, para que quien entra sepa con quién va a hablar.

## ADDED Requirements

### Requirement: Carta «Hola, soy Juanma»
La sección `#quien-soy` SHALL titularse «Hola, soy Juanma» y mostrar, en la columna de lectura, la carta en primera persona aprobada en `docs/specs/02-contenido.md` (cuatro párrafos: ingeniero de datos y desarrollador con más de 7 años para empresas grandes; los pedidos que le llegan y «se puede»; trabajo de punta a punta, en criollo, con propuesta por escrito y sin desaparecer; la invitación a escribir). «Más de 7 años» SHALL salir de `sitio.experiencia`.

#### Scenario: Leer la carta
- **WHEN** la persona llega a «Quién soy»
- **THEN** lee el título visible y cuatro párrafos cortos en primera persona

### Requirement: Firma con texto alternativo
Al final de la carta SHALL ir la firma de Juanma (el archivo de `web/public/brand/`, sin redibujar) con `alt="Firma de Juanma"`, sin el nombre repetido debajo.

#### Scenario: Lector de pantalla
- **WHEN** un lector de pantalla llega al final de la carta
- **THEN** anuncia «Firma de Juanma»

### Requirement: Foto de Juanma opcional
La carta SHALL llevar a un lado una foto real de Juanma (distinta a la del hero si hay otra; si no, la misma), con `alt` descriptivo. Sin foto cargada, la carta SHALL verse en una columna sin hueco ni recuadro, y en desarrollo SHALL mostrar `[[FALTA: foto de Juanma para la carta]]`.

#### Scenario: Sin foto en producción
- **WHEN** no hay foto cargada y se corre el build
- **THEN** la carta se ve completa en una columna y no hay marcador

#### Scenario: Con foto en el celular
- **WHEN** hay foto y el ancho es menor a 768 px
- **THEN** la foto va arriba de la carta, sin scroll horizontal
