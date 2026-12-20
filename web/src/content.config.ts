import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Un caso real = un archivo en src/content/casos/ (+ sus capturas). Spec: openspec/specs/casos (y el cambio rediseno-organico).
const casos = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/casos" }),
  schema: ({ image }) =>
    z.object({
      nombre: z.string().min(1),
      url: z.url(), // sitio real del caso
      // Lo que cambió para el cliente, en una frase: es el título de la tarjeta (el nombre va como etiqueta chica).
      resultado: z.string().min(1),
      // Tres partes con rótulos fijos, en lenguaje claro y sin jerga: «Antes» y «Qué cambió» son opcionales (no se publica lo que no se confirmó),
      // «Qué armé» es obligatoria. Sin métricas inventadas.
      antes: z.string().min(1).optional(),
      queArme: z.string().min(1),
      queCambio: z.string().min(1).optional(),
      // Capturas reales. `alt` es obligatorio; `marco` decide el marco decorativo. Vacío = placeholder visible.
      capturas: z
        .array(
          z.object({
            src: image(),
            alt: z.string().min(1),
            marco: z.enum(["celu", "ventana"]),
          }),
        )
        .default([]),
      // Opcionales: se muestran solo si existen (no hay datos todavía; ver docs/pendientes-juanma.md).
      testimonio: z.object({ texto: z.string().min(1), autor: z.string().min(1), rol: z.string().min(1) }).optional(),
      video: z.object({ src: z.string().min(1), poster: image() }).optional(), // src = ruta dentro de public/
      orden: z.number().int(),
      publicado: z.boolean().default(false),
    }),
});

export const collections = { casos };
