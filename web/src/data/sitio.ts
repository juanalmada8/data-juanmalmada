// Datos fijos del sitio: único lugar para nombre y contacto. Sin plazos de respuesta (pedido de Juanma). Fuente: docs/specs/02-contenido.md.
import { MENSAJES, TELEFONO_E164, urlWhatsApp } from "../lib/whatsapp";

export const sitio = {
  nombre: "Juan Martín Almada Ortiz",
  corto: "Juanma",
  lema: "Un solo proveedor, todo el sistema.", // lema del manual: va en el pie
  titular: "Todo el sistema, un solo proveedor.", // titular del hero (decisión de Juanma, 2026-10-27)
  ubicacion: "Argentina · 100% remoto", // sin ciudad ni plazos (pedido de Juanma, 2026-11-15)
  url: "https://juanmalmada.com",
  experiencia: "más de 7\u00a0años",
};

// Datos de contacto: una sola fuente (barra, hero, casos, charla, cierre, pie y datos estructurados). WhatsApp es la única acción; Instagram y LinkedIn van solo en el pie.
export const contacto = {
  whatsapp: urlWhatsApp(MENSAJES.base), // mensaje base (barra, hero, cierre, flotante)
  whatsappCharla: urlWhatsApp(MENSAJES.charla), // «Por dónde empezar»
  telefono: TELEFONO_E164,
  instagram: "https://instagram.com/almadaortiz.dev",
  mail: "juanalmada1395@gmail.com",
  linkedin: "https://www.linkedin.com/in/juan-martin-almada-ortiz/",
};
