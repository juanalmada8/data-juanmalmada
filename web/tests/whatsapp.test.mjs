// node --test tests/   (Node ≥ 22.18 corre .ts sin dependencias; estos módulos no tienen imports)
import test from "node:test";
import assert from "node:assert/strict";
import { MENSAJES, NUMERO_WHATSAPP, urlWhatsApp } from "../src/lib/whatsapp.ts";

const texto = (url) => decodeURIComponent(new URL(url).searchParams.get("text"));

test("sin mensaje, el link usa el base, que termina abierto para que la persona siga con su caso", () => {
  const url = urlWhatsApp();
  assert.equal(new URL(url).pathname, `/${NUMERO_WHATSAPP}`);
  assert.equal(texto(url), MENSAJES.base);
  assert.equal(MENSAJES.base, "Hola Juanma, vi tu web. Hoy hago esto a mano: ");
});

test("el mensaje de la charla es el de «Por dónde empezar» y también termina abierto", () => {
  assert.equal(texto(urlWhatsApp(MENSAJES.charla)), "Hola Juanma, quiero la charla de 30 minutos. Mi negocio es: ");
  for (const m of Object.values(MENSAJES)) assert.match(m, /^Hola Juanma, /);
  for (const m of Object.values(MENSAJES)) assert.ok(m.endsWith(": "), `«${m}» tiene que terminar abierto`);
});
