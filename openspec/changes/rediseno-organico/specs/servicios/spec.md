## REMOVED Requirements

### Requirement: Tarjetas con el problema arriba y la solución abajo
**Reason**: Las seis tarjetas de dolores con su botón «Esto me pasa» repiten los servicios y suman botones que compiten con la acción principal.
**Migration**: Reemplazado por la tabla «Hoy / Con un sistema» de `lo-que-cambia`; se borran `QueHago.astro` y `data/temas.ts`.

### Requirement: La última tarjeta invita aunque lo suyo no esté en la lista
**Reason**: Sin tarjetas no hay última tarjeta.
**Migration**: La invitación pasa a «Invitación para lo que no está en la lista» en `lo-que-cambia`.

### Requirement: Sin promesas inventadas
**Reason**: La regla sigue valiendo para toda la página.
**Migration**: Cubierta por «Cifras, testimonios y fotos solo confirmados» en `landing`.
