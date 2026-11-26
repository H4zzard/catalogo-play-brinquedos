import { existsSync } from "node:fs";
import path from "node:path";
import { CatalogApp } from "@/components/CatalogApp";
import { PRODUCTS, getProductImage } from "@/data/products";

/**
 * Verifica no servidor/build quais fotos existem em /public.
 * Produtos sem foto exibem um placeholder neutro com o nome do arquivo pendente.
 */
function getMissingImageIds(): string[] {
  const publicDir = path.join(process.cwd(), "public");
  return PRODUCTS.filter((p) => !existsSync(path.join(publicDir, getProductImage(p.id).small))).map(
    (p) => p.id,
  );
}

export default function Home() {
  return <CatalogApp products={PRODUCTS} missingImageIds={getMissingImageIds()} />;
}
