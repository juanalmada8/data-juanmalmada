// Revisa el build (dist/): corré `npm run build` antes. Sin dist/ estos tests se saltean; en CI el build va antes que los tests.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const dist = new URL("../dist/", import.meta.url).pathname;
const hay = existsSync(join(dist, "index.html"));
const opciones = { skip: hay ? false : "no hay dist/: corré npm run build" };
const leer = (f) => readFileSync(join(dist, f), "utf8");
const htmls = (dir = dist) => readdirSync(dir).flatMap((n) => {
  const ruta = join(dir, n);
  return statSync(ruta).isDirectory() ? htmls(ruta) : ruta.endsWith(".html") ? [ruta] : [];
});

test("la web publicada no trae marcadores [[FALTA]] ni TODO", opciones, () => {
  for (const f of htmls()) assert.doesNotMatch(readFileSync(f, "utf8"), /\[\[FALTA|TODO/, f);
});

test("hay como mucho cinco botones de WhatsApp en la home (barra, hero, casos, «Por dónde empezar» y cierre), más el flotante del celular", opciones, () => {
  const html = leer("index.html");
  const botones = html.match(/class="[^"]*\bboton-wa\b[^"]*"/g) ?? [];
  assert.ok(botones.length >= 1 && botones.length <= 5, `botones de WhatsApp: ${botones.length}`);
  assert.equal((html.match(/<a [^>]*data-wa-flotante/g) ?? []).length, 1, "tiene que haber un solo botón flotante");
});

test("el sitemap tiene la home y no la 404, y robots.txt apunta a él", opciones, () => {
  assert.ok(existsSync(join(dist, "sitemap-index.xml")));
  const mapa = leer("sitemap-0.xml");
  assert.match(mapa, /<loc>https:\/\/juanmalmada\.com\/<\/loc>/);
  assert.doesNotMatch(mapa, /404/);
  assert.match(leer("robots.txt"), /^Sitemap: https:\/\/juanmalmada\.com\/sitemap-index\.xml$/m);
});

test("la home declara es-AR, título y descripción dentro de los largos, canónico y datos estructurados ProfessionalService", opciones, () => {
  const html = leer("index.html");
  assert.match(html, /<html lang="es-AR"/);
  const titulo = /<title>([^<]+)<\/title>/.exec(html)[1];
  const descripcion = /<meta name="description" content="([^"]+)"/.exec(html)[1];
  assert.ok(titulo.length <= 60, `título de ${titulo.length}`);
  assert.ok(descripcion.length <= 160, `descripción de ${descripcion.length}`);
  assert.match(html, /<link rel="canonical" href="https:\/\/juanmalmada\.com\/"/);
  const ld = JSON.parse(/<script type="application\/ld\+json">([^<]+)<\/script>/.exec(html)[1]);
  assert.equal(ld["@type"], "ProfessionalService");
  assert.equal(ld.areaServed, "AR");
  assert.ok(ld.telephone.startsWith("+54") && ld.sameAs.length === 2);
});

test("Instagram y LinkedIn aparecen una sola vez en la home (en el pie)", opciones, () => {
  const html = leer("index.html").replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, "");
  assert.equal((html.match(/instagram\.com/g) ?? []).length, 1);
  assert.equal((html.match(/linkedin\.com/g) ?? []).length, 1);
});
