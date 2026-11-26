"use client";

import { ImageOff } from "lucide-react";
import { useState } from "react";
import { getProductImage, type Product } from "@/data/products";

interface ProductImageProps {
  product: Product;
  missing: boolean;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Versão compacta do placeholder (miniaturas). */
  compact?: boolean;
}

/**
 * Foto do produto: WebP estático já otimizado (400px e 800px), servido direto,
 * sem processamento no servidor. Card, detalhes e carrinho usam os MESMOS
 * arquivos, então a foto ampliada aproveita o que já está em cache.
 * Se o arquivo não existir, mostra um placeholder neutro — nunca outro brinquedo.
 */
export function ProductImage({
  product,
  missing,
  sizes,
  priority = false,
  className = "",
  compact = false,
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);
  const image = getProductImage(product.id);

  if (missing || failed) {
    return (
      <div
        role="img"
        aria-label={`Foto de ${product.name} indisponível no momento`}
        className={`flex size-full flex-col items-center justify-center gap-1.5 bg-slate-50 p-2 text-center text-slate-400 ${className}`}
      >
        <ImageOff aria-hidden="true" className={compact ? "size-5" : "size-8"} />
        {!compact && (
          <>
            <span className="text-xs font-bold text-slate-500">Foto em breve</span>
            <span className="max-w-full text-[10px] leading-tight break-all text-slate-400">
              Arquivo pendente: imagens/{product.id}
            </span>
          </>
        )}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- imagens já otimizadas no build
    <img
      src={image.small}
      srcSet={image.srcSet}
      sizes={sizes}
      alt={product.name}
      width={400}
      height={400}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
      className={`size-full object-contain ${className}`}
    />
  );
}
