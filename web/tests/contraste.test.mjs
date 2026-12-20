// Contraste AA (4.5:1) de los pares de colores que usa el diseño editorial, con los tonos reales de la paleta (tokens.css).
import test from "node:test";
import assert from "node:assert/strict";

const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const L = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => (Math.max(L(a), L(b)) + 0.05) / (Math.min(L(a), L(b)) + 0.05);
const mezcla = (a, b, pa) => a.map((v, i) => v * pa + b[i] * (1 - pa)); // color-mix(in srgb, a pa%, b)

const pino = [0x13, 0x3a, 0x2e], musgo = [0x3f, 0x7a, 0x5c], salvia = [0xa8, 0xc5, 0xae], crema = [0xf3, 0xef, 0xe3], lima = [0xd4, 0xe8, 0x5c];
const musgoHondo = mezcla(musgo, pino, 0.6);
const pinoSuave = mezcla(pino, crema, 0.76);

test("los pares de texto y fondo del sitio pasan AA (4.5:1)", () => {
  const pares = {
    "crema sobre pino (titulares, texto del hero, el cierre y la barra)": [crema, pino],
    "salvia sobre pino (etiqueta «Primer paso», línea chica, mail y datos del pie)": [salvia, pino],
    "pino sobre crema (texto de las secciones claras)": [pino, crema],
    "pino sobre lima (botón de WhatsApp)": [pino, lima],
    "lima sobre pino (el botón con hover)": [lima, pino],
    "pino suave sobre crema (el «hoy» de «Lo que cambia» en celular)": [pinoSuave, crema],
    "musgo hondo sobre crema (rótulos «Antes», «Qué armé», «Hoy»)": [musgoHondo, crema],
  };
  for (const [nombre, [a, b]] of Object.entries(pares)) assert.ok(ratio(a, b) >= 4.5, `${nombre}: ${ratio(a, b).toFixed(2)}`);
});
