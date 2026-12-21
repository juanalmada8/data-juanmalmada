## ADDED Requirements

### Requirement: Itálica de acento una sola vez
La itálica de la serif SHALL usarse como mucho una vez en toda la página, en el h1 del hero. Los demás títulos MUST NOT llevar una palabra en itálica ni cerrar con la fórmula «serif + palabra en itálica + punto».

#### Scenario: Revisión de títulos
- **WHEN** se recorren los h2 de la página
- **THEN** ninguno tiene una parte en itálica

## MODIFIED Requirements

### Requirement: Paleta del manual y uso de la lima
La página SHALL usar solo Pino #133A2E, Musgo #3F7A5C, Salvia #A8C5AE, Crema #F3EFE3 y Lima #D4E85C (más blanco si hace falta), y SHALL reservar la lima de forma exclusiva para el botón de WhatsApp, sin usarla como texto, fondo de sección ni acento decorativo.

#### Scenario: Color fuera de los tokens
- **WHEN** un estilo necesita un color
- **THEN** usa una variable de `tokens.css`, nunca un hex suelto

#### Scenario: Botón lima sobre crema
- **WHEN** hay un botón de WhatsApp sobre fondo crema
- **THEN** tiene borde pino de 2 px y texto pino

### Requirement: Mono solo para código y números del índice
JetBrains Mono SHALL usarse solo para guiños de código; los rótulos, datos y pasos van en Manrope. Sin índice numerado, la mono no SHALL usarse en la navegación.

#### Scenario: Marcos de hechos
- **WHEN** se ven la barra, los rótulos y los pasos
- **THEN** están en Manrope y no hay números en mono

## REMOVED Requirements

### Requirement: Números grandes en serif
**Reason**: El brief prohíbe los números gigantes de pasos; «Cómo trabajamos» pasa a texto.
**Migration**: Ver «"Cómo trabajamos" en tres pasos de texto» en `proceso`; la itálica queda regulada por «Itálica de acento una sola vez».
