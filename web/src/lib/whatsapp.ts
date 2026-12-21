// Número y mensajes de WhatsApp: un solo lugar. Sin imports a propósito: lo usa también el test (node:test).

export const NUMERO_WHATSAPP = "5492241583314";
export const TELEFONO_E164 = `+${NUMERO_WHATSAPP}`; // para los datos estructurados (JSON-LD)

// Los mensajes terminan abiertos: quien escribe sigue la frase con su caso, sin tener que pensar cómo empezar ni borrar nada.
export const MENSAJES = {
  base: "Hola Juanma, vi tu web. Hoy hago esto a mano: ",
  charla: "Hola Juanma, quiero la charla de 30 minutos. Mi negocio es: ",
} as const;
export type ClaveMensaje = keyof typeof MENSAJES;
export const MENSAJE_BASE = MENSAJES.base;

export function urlWhatsApp(mensaje: string = MENSAJES.base): string {
  return `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}
