# 02 — Contenido

> Punto de partida. Los textos de acá son **dirección**, no copy final: se pulen iterando con Juanma.

## El mensaje central

Todo el sitio empuja una idea: **lo que pagás hoy te ahorra tiempo y plata mañana.**
No se vende tecnología, se vende lo que cambia en el día a día: menos tareas a mano, todo en un mismo lugar,
y números claros para decidir. Cada sección tiene que poder responder «¿y esto en qué me ahorra?».

Reglas para sostenerlo sin caer en humo:
- El ahorro se muestra con **ejemplos concretos** (horas que ya no se pierden, planillas que desaparecen, turnos que
  se sacan solos), no con porcentajes inventados.
- Números de ahorro solo si salen de un caso real y el cliente los confirma.
- «Inversión» se dice sin vergüenza: es plata bien puesta, no un gasto.

## Para quién: hablarle a todos sin hablarle a nadie en genérico

El público va de un consultorio a una empresa grande o un organismo público. La voz es la misma para todos;
lo que cambia son los **ejemplos**. Cuando un texto es genérico, bajalo a un caso de alguno de estos perfiles:

| Perfil | Le duele | Ejemplo que entiende |
|---|---|---|
| Consultorios y clínicas (**con experiencia real**) | Turnos por teléfono, ausencias, agenda en papel | «Tus pacientes sacan turno solos y les llega el recordatorio.» |
| Comercios, estudios, emprendimientos | Planillas sueltas, no saber qué vende o qué deja plata | «Ventas, stock y caja en un tablero que mirás desde el celular.» |
| Empresas medianas y grandes | Datos repartidos entre sistemas, reportes que se arman a mano | «El reporte del lunes se arma solo y llega a las 8.» |
| Empresas de RRHH (**con experiencia real**) | Legajos, ausencias y novedades en planillas sueltas; reportes de dotación a mano | «Las novedades del mes se cargan en un lugar y el reporte sale solo.» |
| Gobierno y organismos | Trámites manuales, información dispersa, transparencia | «Un sistema que ordena los pedidos y muestra en qué estado está cada uno.» |
| Equipos técnicos (secundario) | Falta alguien que cruce datos, nube, back y front | Detalle técnico en los casos (stack, arquitectura). |

Los ejemplos de la tabla son ilustrativos de **tipos de problema**; no se presentan como clientes ni casos hechos.
Juanma tiene trabajos reales en **salud (clínicas)** y **empresas de RRHH**: esos perfiles pueden decir «ya lo hice»,
pero sin nombres ni detalles hasta que haya un caso confirmado.

## Voz: «Habla como es: de frente.»

| Principio | Qué significa |
|---|---|
| **En criollo** | Voseo, cercanía, cero tecnicismos sin traducir. *Si lo entiende la odontóloga, lo entiende cualquiera* (también el gerente). |
| **Con energía** | Frases cortas, verbos de acción, algo de humor. Que se note que le encanta lo que hace. |
| **Al detalle** | Pasos claros, tiempos concretos, ejemplos reales. Nada de promesas vagas. |

Con empresas y gobierno se sigue usando el vos y la cercanía, pero con menos chiste y más precisión.

**Así sí**
- «Te armo la web, el sistema de turnos y te explico cómo usarlo. Vos ocupate de tus pacientes.»
- «¿Seguís anotando todo en un Excel? Contame cómo trabajás y lo automatizamos.»
- «Lo que hoy te lleva una mañana por semana, que lo haga el sistema.»

**Así no**
- «Ofrecemos soluciones integrales de transformación digital.»
- «Implementamos arquitecturas ETL cloud-native escalables.»
- «Optimizá tus procesos y maximizá tu ROI.»

Primera persona del singular (es una persona, no una agencia): «te armo», «trabajo», nunca «ofrecemos».
Tecnicismos traducidos: **KPIs** → «los números que importan»; **pipeline** → «todo conectado»; **cloud** → «la nube»,
y si hace falta el término técnico, va después de la explicación, no antes.

### Palabras y giros prohibidos en el copy público

Suenan a plantilla o a IA. Si aparecen, reescribí:

> soluciones integrales · transformación digital · potenciá / impulsá tu negocio · llevá tu negocio al siguiente nivel ·
> optimizá / maximizá · ROI · desbloqueá · sin fricción · de manera eficiente · en el mundo actual / en la era digital ·
> experiencias únicas · innovador · de vanguardia · a medida de tus necesidades · sinergia · robusto ·
> escalable (de cara al cliente) · «no solo X, sino también Y» · tríadas de adjetivos · emojis

Y en general: nada de títulos con dos puntos explicativos, nada de rayas (—) encadenando ideas en cada párrafo,
nada de cerrar cada sección con una pregunta retórica.

Excepción: **«de punta a punta»** y **«todo el sistema»** son frases de la marca. Usalas, sin gastarlas.

## Datos fijos (usar tal cual)

- Nombre: **Juan Martín Almada Ortiz**. Corto: **Juanma**.
- Ubicación: **Argentina · 100% remoto** (sin ciudad: Juanma no quiere destacar de dónde es).
- Disponibilidad: no se dice nada (ni plazos ni «respondo ni bien lo veo»).
- Experiencia: **más de 8 años** (decisión de Juanma, 2026-10-27). Ingeniero de datos y desarrollador full stack, en equipos multidisciplinarios y empresas de distintos rubros.
- Formación: **Sistemas en la UNLP**.
- Fuera del código: **hockey**, **cocina**, **rock nacional** (y alternativo), **viajes**.
- Contacto (todo en `web/src/data/sitio.ts`): **WhatsApp** con mensaje precargado (la única acción de la página), **Instagram** (`instagram.com/almadaortiz.dev`), **LinkedIn** y **mail**. Los tres últimos van solo en el pie en texto chico, y el mail también en el cierre (decisión de Juanma, 2026-12-20; antes, 2026-11-17, iban los cuatro juntos en hero, contacto y pie).
- Dominio principal: **juanmalmada.com**.
- Respuesta: no se promete ningún plazo.
- Precios: **todo a presupuesto.** No se muestran precios ni paquetes.
- **No se nombran las empresas** donde trabajó (Mercado Libre, Cencosud, Ualá, Naranja X): fue como consultor y empleado.
  Ni nombres ni logos.

## Mapa del sitio

```
/        Una sola página, con anclas: #lo-que-cambia, #casos, #empezar, #quien-soy, #preguntas, #contacto
/404
```

No hay páginas internas, modales ni formularios (cambio `landing-una-pagina`).

## Home: una sola página, editorial y con una sola acción

> **Historial 2026-10-10 → 2026-12-20.** Landing de 8 secciones → editor de código → página editorial → una página con selector →
> tarjetas grandes de color → mensaje desde lo que le pasa a quien entra (`docs/propuesta-mensaje.md`, 2026-11-14) →
> **rediseño «orgánico y pragmático»** (brief de Juanma del 2026-12-20, más una segunda tanda de cambios del mismo día).
> La fuente de verdad del comportamiento es el cambio OpenSpec `rediseno-organico`. Esto es el **texto final de cada bloque**:
> los componentes lo copian tal cual.

**Posicionamiento:** Juanma **no es «el del turnero»**. Resuelve cualquier cosa que un negocio o una empresa hoy haga a mano, del
comercio de barrio a la empresa con cientos de empleados. Ningún servicio puntual domina la página. Una persona de oficio, no una
agencia: la carta de un profesional de confianza que además es muy bueno, no una landing de SaaS.

**Una sola acción: WhatsApp.** El mismo botón lima, con el mismo estilo, en la barra, el hero, el cierre de casos, «Por dónde
empezar» y el cierre, más el flotante del celular. Instagram, LinkedIn y el mail van solo en el pie, en texto chico (el mail,
además, en el cierre). Sin palabras técnicas: no «dashboards», «plataformas», «soluciones» ni «IA» como gancho; se dice «ver cuánto
vendiste en el celular», «un asistente que contesta por vos».

**Orden:** Hero · Lo que cambia · Casos · Por dónde empezar · Quién soy (con «Cómo trabajamos») · Preguntas · Cierre · Pie.

### Barra
Logo a la izquierda. Enlaces de texto: **Casos · Quién soy · Preguntas**. A la derecha el botón **«Escribime»** (WhatsApp, mensaje
base). Sin números ni progreso. Por debajo de 768 px quedan el logo y «Escribime».

### Hero
- **H1:** «Dejá de hacer a mano lo que puede hacerse solo.» (la itálica de acento, una sola vez en toda la página, va acá.)
- **Bajada:** «Soy Juanma. Hace más de 8 años armo sistemas para empresas grandes. Ahora hago lo mismo para negocios como el tuyo:
  turnos, pedidos, consultas y números, ordenados y funcionando solos.» (No se nombra ninguna empresa hasta que Juanma lo confirme.)
- **Botón (WhatsApp, mensaje base):** «Contame qué hacés a mano →»
- **Link de texto, no botón:** «o mirá un caso real ↓» → `#casos`
- **Línea chica:** «Trabajo para todo el país, 100% remoto. Te atiendo yo, no un call center. La primera charla es gratis.» (Sin ciudad.)
- **Foto de Juanma** a la derecha (arriba y chica en el celular), con bordes suaves, sin círculo. Opcional: sin foto el hero queda en una columna. Se toma de `web/src/assets/juanma/hero.*` (optimizada) o, si no está, de `web/public/juanma-hero.jpg`.

### Lo que cambia en el día a día (`#lo-que-cambia`)
**H2:** «Lo que cambia en el día a día». **Subtítulo:** «Del comercio de barrio a la empresa con cientos de empleados. Si hoy lo hacés a mano, se puede automatizar.»

Cinco filas «Hoy» / «Con un sistema», separadas por líneas finas, sin tarjetas, íconos ni botones por fila:

| Hoy | Con un sistema |
|---|---|
| Contestás WhatsApp a cualquier hora para dar turnos o tomar pedidos. | Tus clientes reservan o piden solos y a vos te llega todo ordenado. |
| Respondés las mismas preguntas todos los días. | Un asistente las contesta por vos, aunque estés ocupado. |
| Stock, pedidos, presupuestos y papeles viven en cuadernos y planillas. | Todo en un solo lugar, y lo que se repite se genera solo. |
| Sabés cuánto ganaste recién a fin de mes, haciendo cuentas. | Lo ves en el celular cuando quieras. |
| En tu empresa, alguien pierde horas por semana armando reportes y cruzando planillas. | Los reportes se arman solos y llegan a quien los necesita. |

Debajo (se recomienda sacarla porque el subtítulo ya lo dice; se decide viéndola en pantalla): «¿Lo tuyo es otra cosa? Si hoy lo
hacés a mano, casi seguro que se puede automatizar. [Contámelo](WhatsApp).»

### Casos (`#casos`)
**H2:** «Cosas que ya están funcionando». **Subtítulo:** «Dos ejemplos de cosas muy distintas. Lo tuyo puede ser otra cosa.»

Un bloque ancho por caso, uno debajo del otro, con la captura real grande (escritorio y celular superpuesto) y el texto **Antes →
Qué armé → Qué cambió**, todo visible, sin «Ver más». Título del caso por el resultado (`resultado`). Nombre del cliente en texto
chico y enlace de texto al sitio («oral.com.ar ↗»). Ninguno se presenta como producto.

- **Oral Odontología Familiar** (oral.com.ar) — *Los pacientes reservan solos.*
  - **Antes:** los turnos se coordinaban por mensaje de texto y con una agenda en papel.
  - **Qué armé:** una web donde los pacientes eligen día y horario solos, con confirmación y recordatorio por mail, lista de espera y un panel para que el consultorio cargue su disponibilidad.
  - **Qué cambió:** `[[FALTA: dato real]]` (solo se muestra si Juanma lo carga).
  - **Testimonio:** `[[FALTA: frase de la odontóloga]]` (solo si lo carga).
- **Staffy** (jobs.wearestaffy.com) — *Los candidatos llegan ya filtrados.*
  - **Antes:** las búsquedas y los candidatos se manejaban a mano, entre mails y planillas. (Texto de Juanma, 2026-12-20; confirmar que es exacto.)
  - **Qué armé:** una web donde las empresas publican sus búsquedas y los candidatos se postulan. El sistema hace un primer filtro solo y manda los mails automáticamente, así el equipo solo revisa a los que valen la pena.
  - **Qué cambió** y **testimonio:** igual que en Oral.

**Cierre:** «El próximo puede ser el tuyo.» + botón «Contame qué hacés a mano →».

### Por dónde empezar (`#empezar`, fondo pino; la única sección comercial)
- **Etiqueta chica:** «Primer paso»
- **H2:** «Una charla de 30 minutos, sin costo»
- **Texto:** «Me contás cómo funciona tu negocio hoy y qué te está comiendo tiempo. Te digo qué automatizaría primero, cómo lo haría y cuánto saldría aproximadamente. Si no tiene sentido hacer nada, también te lo digo.»
- **Lista con guiones:** Sin compromiso y sin vueltas · Sin palabras técnicas · Te llevás un plan claro, aunque no trabajemos juntos
- **Botón (WhatsApp, mensaje de la charla):** «Quiero mi charla →» — mensaje: «Hola Juanma, quiero la charla de 30 minutos. Mi negocio es: »
- Sin precios ni planes.

### Quién soy (`#quien-soy`)
**H2:** «Hola, soy Juanma». Carta en columna de lectura, con la foto de Juanma a un lado (opcional) y la firma al final
(`alt="Firma de Juanma"`):

> Soy ingeniero de datos y desarrollador. Antes de trabajar por mi cuenta pasé años en empresas grandes, armando los sistemas que ordenan negocios que mueven miles de operaciones por día.
>
> Hoy uso esa experiencia para negocios como el tuyo. Me escriben cosas como «quiero que los turnos se den solos», «estoy todo el día contestando lo mismo» o «no sé cuánto estoy ganando». Casi siempre la respuesta es la misma: se puede, y no hace falta que sepas nada de tecnología.
>
> Trabajo de punta a punta y te hablo en criollo. Te digo qué conviene hacer, qué no y cuánto sale, por escrito y antes de empezar. Y cuando termino, no desaparezco.
>
> Si hay algo en tu negocio que hoy hacés a mano, escribime y lo vemos.

**H3 «Cómo trabajamos»,** tres pasos en una fila de texto, sin números gigantes ni cajas:
1. **Charlamos.** Me contás cómo trabajás hoy. La primera charla es gratis.
2. **Te paso una propuesta por escrito.** Qué armaría, en qué orden y cuánto sale.
3. **Lo armo por etapas y te lo dejo andando.** Lo vas viendo funcionar antes del final y, si querés, sigo con soporte todos los meses.

### Preguntas (`#preguntas`)
**H2:** «Preguntas que me hacen siempre». `<details>` nativo, todo cerrado, líneas finas.
- **¿Cuánto sale?** Depende de lo que necesites: puede ser algo chico que se resuelve en días o un sistema completo. Primero charlamos (gratis), y después te paso una propuesta por escrito, por etapas, con el precio de cada una.
- **¿Tengo que saber de tecnología?** No. Te lo explico en criollo, te enseño a usarlo y quedo disponible para lo que necesites.
- **Ya uso planillas o un sistema. ¿Hay que tirar todo?** No. Casi siempre se puede aprovechar lo que ya tenés y conectarlo o mejorarlo de a poco.
- **¿Qué pasa si después algo no anda?** Lo arreglo. Podés sumar un abono mensual de soporte y mejoras, así no quedás colgado nunca.
- **¿Trabajás con gente de cualquier parte del país?** Sí, todo es remoto. Charlamos por videollamada o WhatsApp.
- **¿Cuánto tarda?** Desde unos días para algo puntual hasta algunas semanas para un sistema completo. Los plazos van en la propuesta.

### Cierre (`#contacto`, fondo pino, centrado)
**H2:** «¿Qué hacés hoy a mano?» · **Texto:** «Contámelo en un mensaje y te digo cómo lo resolvería. Sin compromiso.» · **Botón (WhatsApp, mensaje base):** «Escribime por WhatsApp →» · **Debajo, chico:** «¿Preferís mail?» + el mail.

### Pie
Una línea: logo chico · «Un solo proveedor, todo el sistema.» · Instagram · LinkedIn · Mail (texto) · «Argentina · 100% remoto · © {año}».

### 404
Un solo botón («Volver al inicio») y un enlace de texto a WhatsApp.

**WhatsApp:** número y mensajes en `web/src/lib/whatsapp.ts` (`base` y `charla`). El mensaje base termina abierto para que la
persona siga con su caso: «Hola Juanma, vi tu web. Hoy hago esto a mano: ». **Botón flotante (solo celular y tablet):** botón chico
lima abajo a la derecha, aparece al pasar el hero y se esconde con el cierre y el pie.

**Lo que NO dice la web:** ningún plazo de respuesta, la ciudad ni «consultorios» como público (pedido del 2026-11-15, sigue
vigente). Cambió el 2026-12-20: la charla «sin costo» y «Primero charlamos (gratis)» sí se dicen, a pedido expreso de Juanma;
sigue sin haber precios ni planes con monto.

**Pendientes de datos** (se completan en `docs/pendientes-juanma.md`; nada se publica a medias): foto(s) de Juanma, si se puede nombrar
a una empresa grande, cifras reales y testimonios de Oral y Staffy, el «Antes» de Staffy, si cuenta que el primer sistema fue para su
hermana, y el mail con dominio propio.

## Migración del contenido actual

Se llevó **casi todo** lo del `index.html` viejo. Cambia la voz, no la sustancia. Dónde quedó cada cosa en la web de hoy (rediseño del 2026-12-20):

| Antes | Ahora |
|---|---|
| Hero «control y previsibilidad» | Bajada del hero y la tabla «Lo que cambia en el día a día» |
| Resultados y soluciones (seguimiento diario, reportería, integración de fuentes, alertas) | Filas «Lo que cambia»: cuánto ganaste a fin de mes, reportes que se arman solos, todo en un solo lugar |
| Método de 4 pasos | «Cómo trabajamos», tres pasos de texto dentro de «Quién soy» |
| Experiencia: Mercado Libre · Cencosud · Ualá · Naranja X | **No va.** No se nombran empresas hasta que Juanma lo confirme (hoy: «empresas grandes») |
| Sobre mí + «convertir datos dispersos en un sistema de gestión confiable» | «Hola, soy Juanma» (la carta, `#quien-soy`) |
| Contacto: mail, WhatsApp, LinkedIn | WhatsApp en todos los botones; Instagram, LinkedIn y mail en el pie; el mail también en el cierre |
| «Respuesta en menos de 24h hábiles» | Quitado el 2026-11-15: no se promete un plazo |
| Footer «Buenos Aires, Argentina» | «Argentina · 100% remoto» |

## Plantilla de caso (`web/src/content/casos/<id>.md`)

Un caso = un archivo + sus capturas. El esquema está en `web/src/content.config.ts` y **falla el build** si falta un campo obligatorio.

```yaml
nombre: "Oral Odontología Familiar"
url: "https://oral.com.ar"              # sitio real; abre en otra pestaña
resultado: "Los pacientes reservan solos."   # título del caso (h3)
antes: "Los turnos se coordinaban por mensaje de texto y con una agenda en papel."   # opcional
queArme: "Una web donde los pacientes eligen día y horario solos, con confirmación y recordatorio por mail, lista de espera y un panel para que el consultorio cargue su disponibilidad."   # obligatorio
queCambio: "…"                           # opcional: un dato real que Juanma confirme; si falta, no se muestra
testimonio: { texto: "…", autor: "…", rol: "…" }   # opcional
capturas:                                # reales; vacío = placeholder visible en desarrollo
  - src: "../../assets/casos/oral-escritorio.png"
    alt: "Portada de oral.com.ar con el botón para reservar un turno"   # obligatorio
    marco: ventana                       # celu | ventana (marco decorativo)
orden: 1
publicado: true                          # false = no aparece
```

Reglas: solo lo que Juanma contó; sin métricas, ahorros ni testimonios que no estén confirmados; capturas sin datos
de personas (anonimizar antes de subir). `npm run build` lista en consola las capturas que faltan (`[FALTA] captura de …`).
Agregar un caso nuevo = crear su archivo; aparece como un bloque más, sin tocar componentes. Todo el texto del caso se ve
a la vez (sin «Ver más»); las partes sin dato no se dibujan en producción.

## SEO y metadatos

- Title home: «Juanma Almada · Sistemas para que tu negocio funcione solo» (≤ 60 caracteres).
- Description: «Turnos online, asistentes que contestan por vos y tus números en el celular, hechos a medida por un ingeniero de datos. Todo el país, 100% remoto.» (≤ 160 caracteres; la del brief era más larga y se acortó).
- Canónico a `https://juanmalmada.com/`; la 404 va con `noindex` y sin canónico.
- `sitemap-index.xml` (con `@astrojs/sitemap`, sin la 404) y `robots.txt` con la línea `Sitemap:`.
- JSON-LD `ProfessionalService` en la home (nombre, url, `areaServed` AR, teléfono y `sameAs` con Instagram y LinkedIn, todo desde `sitio.ts`).
- OG image 1200×630: hoy `og-default.png` de la marca (todavía con el diseño viejo); la nueva, con el logo, el titular y la foto, queda pendiente (ver `docs/pendientes-juanma.md`).

**«Sin compromiso»** va solo en «Por dónde empezar» y en el cierre; en el resto de la página no se repite (2026-12-20).
