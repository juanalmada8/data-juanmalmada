## ADDED Requirements

### Requirement: «Cómo trabajamos» en tres pasos de texto
Debajo de la carta de «Quién soy» SHALL ir un h3 «Cómo trabajamos» con tres pasos en texto, sin números gigantes ni cajas: **Charlamos.** («Me contás cómo trabajás hoy. Sin costo y sin compromiso.»), **Te paso una propuesta por escrito.** («Qué armaría, en qué orden y cuánto sale.») y **Lo armo por etapas y te lo dejo andando.** («Lo vas viendo funcionar antes del final y, si querés, sigo con soporte todos los meses.»).

#### Scenario: Escritorio
- **WHEN** el ancho es de 1024 px o más
- **THEN** los tres pasos se ven en una fila de texto, con el nombre del paso en negrita y su número, si lo hay, del tamaño del texto

#### Scenario: Celular
- **WHEN** el ancho es menor a 768 px
- **THEN** los pasos se apilan en orden, sin scroll horizontal

## MODIFIED Requirements

### Requirement: Sin plazos ni precios
«Cómo trabajamos» MUST NOT mostrar montos, plazos de entrega ni niveles de soporte; el soporte mensual se menciona sin precio ni horarios, y «sin costo» se refiere solo a la primera charla.

#### Scenario: Paso «Soporte»
- **WHEN** se lee el tercer paso (el que habla del soporte)
- **THEN** dice que Juanma lo deja andando y que, si la persona quiere, sigue con soporte todos los meses, sin horarios ni tiempos de respuesta

## REMOVED Requirements

### Requirement: Cuatro pasos en orden
**Reason**: Los cuatro pasos con números grandes en su propia sección se leen como plantilla.
**Migration**: Reemplazado por «"Cómo trabajamos" en tres pasos de texto», dentro de «Quién soy».

### Requirement: Lo que hago y lo que no hago
**Reason**: Las dos cajas «Lo que hago / Lo que no hago» quedan fuera del brief; sus compromisos («en criollo», «no desaparezco») pasan a la carta.
**Migration**: Ver la carta de `quien-soy`.
