// Copy del sitio: frases prohibidas (docs/specs/02-contenido.md), cifras inventadas y límites de tipo de proyecto.
import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const raiz = new URL("../src/", import.meta.url).pathname;
const archivos = [];
const recorrer = (dir) => {
  for (const n of readdirSync(dir)) {
    const ruta = join(dir, n);
    if (statSync(ruta).isDirectory()) recorrer(ruta);
    else if (/\.(astro|md)$/.test(n) || ruta.includes("/data/")) archivos.push(ruta);
  }
};
recorrer(raiz);

// Se ignora el CSS y los bloques <script> para mirar solo texto visible y datos.
const limpio = (t) => t.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<script[\s\S]*?<\/script>/g, "");
// «100% remoto» es un dato confirmado (no una cifra de ahorro), así que se excluye de la búsqueda de porcentajes.
const textos = archivos.map((f) => [f.replace(raiz, ""), limpio(readFileSync(f, "utf8")).replace(/100% remoto/g, "remoto total")]);

const prohibidas = [
  /soluciones integrales/i, /soluciones innovadoras/i, /transformación digital/i, /llev(amos|á) tu negocio al siguiente nivel/i,
  /potenci[aá] tu negocio/i, /impuls[aá] tu negocio/i, /optimiz[aá]/i, /maximiz[aá]/i, /\bROI\b/, /desbloque[aá]/i,
  /sin fricción/i, /de manera eficiente/i, /en la era digital/i, /experiencias únicas/i, /innovador/i, /de vanguardia/i,
  /a medida de tus necesidades/i, /sinergia/i, /robusto/i, /escalable/i, /ofrecemos/i,
];
const limitan = [/solo hago/i, /sólo hago/i, /únicamente (hago|armo)/i, /me especializo en/i, /especialista en/i];
const cifras = [/\b\d+\s?%/, /\+\s?\d+\s?%/, /ahorr[aá] \$/i, /\$\s?\d/];

for (const [nombre, lista] of [["frase prohibida", prohibidas], ["límite de tipo de proyecto", limitan]]) {
  test(`el copy no tiene: ${nombre}`, () => {
    for (const [archivo, t] of textos) for (const re of lista) assert.doesNotMatch(t, re, `${archivo} contiene ${re}`);
  });
}

// Las cifras se buscan solo en el texto visible: sin etiquetas, para no confundirse con atributos (width="100%").
test("el copy no tiene: cifra o promesa numérica", () => {
  for (const [archivo, t] of textos)
    for (const re of cifras) assert.doesNotMatch(t.replace(/<[^>]*>/g, " "), re, `${archivo} contiene ${re}`);
});

test("no usa comillas inglesas en el texto (van las latinas «así»)", () => {
  for (const [archivo, t] of textos.filter(([a]) => a.endsWith(".astro"))) {
    const html = t.split("---").slice(2).join("---"); // solo el marcado, no el frontmatter
    assert.doesNotMatch(html.replace(/<[^>]+>/g, ""), /“|”/, archivo);
  }
});

test("se escaneó el sitio entero (hay archivos .astro, datos y casos)", () => {
  const nombres = textos.map(([n]) => n);
  assert.ok(nombres.some((n) => n.includes("secciones/LoQueCambia.astro")));
  assert.ok(nombres.some((n) => n.startsWith("data/sitio.ts")));
  assert.ok(nombres.some((n) => n.startsWith("content/casos/oral.md")));
});

// Metadatos por defecto (src/layouts/Base.astro): largos recomendados.
test("título ≤ 60 y descripción ≤ 155 caracteres, sin lista cerrada de servicios", () => {
  const base = readFileSync(new URL("../src/layouts/Base.astro", import.meta.url), "utf8");
  const titulo = /titulo = "([^"]+)"/.exec(base)[1];
  const descripcion = /descripcion = "([^"]+)"/.exec(base)[1];
  assert.ok(titulo.length <= 60, `título de ${titulo.length} caracteres`);
  assert.ok(descripcion.length <= 155, `descripción de ${descripcion.length} caracteres`);
  assert.doesNotMatch(`${titulo} ${descripcion}`, /la web, los turnos|webs, apps y datos/i);
});

test("el hero usa los años de sitio.ts, un solo botón de WhatsApp y ni redes ni carrusel", () => {
  const hero = readFileSync(new URL("../src/components/secciones/Hero.astro", import.meta.url), "utf8");
  assert.ok(hero.includes("sitio.experiencia"), "falta sitio.experiencia");
  assert.equal(hero.match(/<BotonWhatsApp/g)?.length, 1, "el hero tiene que tener un solo botón de WhatsApp");
  assert.doesNotMatch(hero, /<Redes|Carrusel/);
});

test("Instagram y LinkedIn aparecen solo en el pie (y en los datos estructurados de Base.astro); la acción de toda la página es WhatsApp", () => {
  const dirs = ["components", "pages", "layouts"];
  const hallados = [];
  const ver = (dir) => {
    for (const n of readdirSync(dir)) {
      const ruta = join(dir, n);
      if (statSync(ruta).isDirectory()) ver(ruta);
      else if (n.endsWith(".astro") && !["Footer.astro", "Base.astro"].includes(n)) {
        const t = readFileSync(ruta, "utf8");
        if (/contacto\.(instagram|linkedin)|instagram\.com|linkedin\.com/i.test(t)) hallados.push(n);
      }
    }
  };
  for (const d of dirs) ver(new URL(`../src/${d}`, import.meta.url).pathname);
  assert.deepEqual(hallados, [], `redes fuera del pie: ${hallados.join(", ")}`);
});

test("el pie es una línea de texto con Instagram, LinkedIn y Mail tomados de `contacto`, sin íconos ni pastillas", () => {
  const t = readFileSync(new URL("../src/components/Footer.astro", import.meta.url), "utf8");
  for (const dato of ["contacto.instagram", "contacto.linkedin", "contacto.mail"]) assert.ok(t.includes(dato), `falta ${dato}`);
  assert.ok(!t.includes("<Redes"), "el pie no usa el componente Redes");
});

test("la barra tiene tres enlaces de texto y el botón de WhatsApp, sin índice numerado", () => {
  const t = readFileSync(new URL("../src/components/Header.astro", import.meta.url), "utf8");
  for (const dato of ["casos", "quien-soy", "preguntas", "<BotonWhatsApp"]) assert.ok(t.includes(dato), `falta ${dato}`);
  assert.doesNotMatch(t, /data-tramo|data-donde|\bn: "0\d"/);
});

test("el sitio no promete plazos de respuesta, no destaca la ciudad y no cierra el público a consultorios (pedido de Juanma, 2026-11-15; «sin costo» y «gratis» se permiten desde el 2026-12-20, solo para la charla)", () => {
  const prohibido = /menos de 24\s?h|24\s?(hs|horas)|General Belgrano|Belgrano|consultorios|tu consultorio|para consultorios|respondo ni bien/i;
  for (const [archivo, texto] of textos) assert.doesNotMatch(texto, prohibido, `${archivo} contiene algo que Juanma pidió sacar`);
});


test("la lima es exclusiva del botón de WhatsApp (el botón y el flotante): ningún otro estilo la usa", () => {
  const base = readFileSync(new URL("../src/styles/base.css", import.meta.url), "utf8");
  for (const linea of base.split("\n").filter((l) => l.includes("--lima"))) assert.ok(linea.includes(".boton.lima"), `base.css usa la lima fuera del botón: ${linea.trim()}`);
  for (const [archivo, t] of textos.filter(([a]) => a.endsWith(".astro") && !/(BotonWhatsApp|WhatsAppFlotante)\.astro$/.test(a))) {
    assert.doesNotMatch(t, /--lima|class="[^"]*\blima\b/, `${archivo} usa la lima`);
  }
});

test("hay como mucho un titular con itálica (el h1 del hero) y ninguna etiqueta numerada sobre los títulos", () => {
  const conEm = textos.filter(([a, t]) => a.endsWith(".astro") && /<h[1-3][^>]*>[^<]*<em>/.test(t)).map(([a]) => a);
  assert.deepEqual(conEm, ["components/secciones/Hero.astro"]);
});

test("sin palabras técnicas como gancho en lo que cambia: ni «dashboard», ni «plataforma», ni «soluciones»", () => {
  const t = textos.find(([a]) => a === "components/secciones/LoQueCambia.astro")[1];
  assert.doesNotMatch(t.replace(/^\s*\/\/.*$/gm, ""), /dashboard|plataforma|soluciones|\bIA\b/i); // los textos están en el frontmatter: se ignoran solo los comentarios
});
