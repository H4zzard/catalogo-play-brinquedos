/**
 * Gera as fotos otimizadas (WebP) a partir da pasta imagens/.
 *
 *   imagens/<nome>.png  →  public/produtos/<id>-400.webp e <id>-800.webp
 *   imagens/logo.jpg    →  public/logo-360.webp e public/logo-720.webp
 *
 * Uso: npm run imagens
 * Ao adicionar uma foto nova, salve-a em imagens/ e rode o comando de novo.
 */
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "imagens");
const OUT = path.join(ROOT, "public");

const normalize = (s) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Nome do arquivo original (normalizado) → id do produto, quando diferentes. */
const ALIASES = {
  "piscina-de-bolinha-leao-inflavel": "piscina-de-bolinhas-leao-inflavel",
  "piscina-de-bolinha-tradicional": "piscina-de-bolinhas-tradicional",
  "piscina-de-bolinha-tartaruga-inflavel": "piscina-de-bolinhas-tartaruga-inflavel",
};

if (!existsSync(SRC)) throw new Error("Pasta imagens/ não encontrada.");
mkdirSync(path.join(OUT, "produtos"), { recursive: true });

for (const file of readdirSync(SRC)) {
  if (!/\.(png|jpe?g|webp)$/i.test(file)) continue;
  const input = path.join(SRC, file);
  const key = normalize(file);

  if (key === "logo") {
    for (const w of [360, 720]) {
      await sharp(input)
        .resize(w)
        .webp({ quality: 82 })
        .toFile(path.join(OUT, `logo-${w}.webp`));
    }
    console.log(`✓ ${file} → logo`);
    continue;
  }

  const id = ALIASES[key] ?? key;
  for (const w of [400, 800]) {
    await sharp(input)
      .resize(w)
      .webp({ quality: 78, effort: 5 })
      .toFile(path.join(OUT, "produtos", `${id}-${w}.webp`));
  }
  console.log(`✓ ${file} → ${id}`);
}
