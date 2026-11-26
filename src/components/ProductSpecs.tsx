import { Baby, Box, Circle, Move3d, Ruler, Weight, type LucideIcon } from "lucide-react";
import type { ProductSpec, SpecKind } from "@/lib/format";

const ICONS: Record<SpecKind, LucideIcon> = {
  dimensions: Move3d,
  diameter: Circle,
  wall: Ruler,
  weight: Weight,
  quantity: Box,
  age: Baby,
  none: Ruler,
};

interface ProductSpecsProps {
  specs: ProductSpec[];
  variant?: "card" | "details";
}

export function ProductSpecs({ specs, variant = "card" }: ProductSpecsProps) {
  if (variant === "details") {
    return (
      <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
        {specs.map((spec) => {
          const Icon = ICONS[spec.kind];
          return (
            <div key={spec.label} className="flex items-center gap-3 bg-white px-4 py-3">
              <Icon aria-hidden="true" className="size-5 shrink-0 text-brand-blue" />
              <dt className="flex-1 text-[15px] text-muted">{spec.label}</dt>
              <dd className="text-right text-[15px] font-bold text-ink">{spec.value}</dd>
            </div>
          );
        })}
      </dl>
    );
  }

  return (
    <dl className="flex flex-col gap-1.5">
      {specs.map((spec) => {
        const Icon = ICONS[spec.kind];
        return (
          <div
            key={spec.label}
            className="flex min-w-0 items-start gap-1.5"
            title={spec.description}
          >
            <Icon aria-hidden="true" className="mt-[3px] size-3.5 shrink-0 text-brand-blue/80" />
            <div className="min-w-0 leading-tight">
              <dt className="text-[10.5px] font-semibold tracking-wide text-muted uppercase @[150px]:text-[11px]">
                <span aria-hidden="true">{spec.label}</span>
                <span className="sr-only">
                  {spec.kind === "dimensions" ? "Medidas" : spec.label}
                </span>
              </dt>
              <dd className="text-[12.5px] font-bold break-words text-ink @[150px]:text-[13px]">
                <span aria-hidden="true">{spec.value}</span>
                <span className="sr-only">{spec.description}</span>
              </dd>
            </div>
          </div>
        );
      })}
    </dl>
  );
}
