// Fotos de Juanma puestas a mano en public/ (juanma-hero.jpg, juanma-carta.jpg). Si el archivo no existe devuelve undefined
// y la sección se arma sin foto y sin hueco. La ruta se resuelve en el build, no en el navegador.
import { existsSync } from "node:fs";
import { join } from "node:path";

export function fotoPublica(nombre: "hero" | "carta"): string | undefined {
  const archivo = `juanma-${nombre}.jpg`;
  return existsSync(join(process.cwd(), "public", archivo)) ? `/${archivo}` : undefined;
}
