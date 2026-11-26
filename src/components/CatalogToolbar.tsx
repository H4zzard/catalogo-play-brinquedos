"use client";

import { Search, X } from "lucide-react";
import type { Category, CategoryId } from "@/data/products";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div role="search" className="relative">
      <label htmlFor="busca" className="sr-only">
        Buscar brinquedo pelo nome
      </label>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted"
      />
      <input
        id="busca"
        type="search"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        placeholder="Buscar brinquedo…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full rounded-2xl border border-line bg-white pr-12 pl-12 text-base text-ink shadow-[0_2px_10px_-4px_rgb(29_95_214/0.15)] transition outline-none placeholder:text-muted/80 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 [&::-webkit-search-cancel-button]:appearance-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute top-1/2 right-1.5 grid size-10 -translate-y-1/2 place-items-center rounded-xl text-muted transition hover:bg-slate-100 hover:text-ink"
          aria-label="Limpar busca"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      )}
    </div>
  );
}

interface CategoryFilterProps {
  categories: readonly (Category & { count: number })[];
  value: CategoryId | "todos";
  total: number;
  onChange: (value: CategoryId | "todos") => void;
}

export function CategoryFilter({ categories, value, total, onChange }: CategoryFilterProps) {
  const options = [{ id: "todos" as const, label: "Todos", count: total }, ...categories];
  return (
    <div className="relative -mx-4 sm:mx-0">
      <div
        role="group"
        aria-label="Filtrar por categoria"
        className="no-scrollbar flex snap-x scroll-px-4 gap-2 overflow-x-auto px-4 py-1 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
      >
        {options.map((option) => {
          const active = option.id === value;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option.id)}
              className={`flex h-10 shrink-0 snap-start items-center gap-1.5 rounded-full border px-4 text-sm font-bold whitespace-nowrap transition active:scale-95 ${
                active
                  ? "border-brand-blue bg-brand-blue text-white shadow-[0_6px_14px_-6px_rgb(29_95_214/0.7)]"
                  : "border-line bg-white text-ink hover:border-brand-blue/40 hover:bg-brand-blue-soft"
              }`}
            >
              {option.label}
              <span
                className={`rounded-full px-1.5 text-xs font-extrabold ${
                  active ? "bg-white/20 text-white" : "bg-slate-100 text-muted"
                }`}
              >
                {option.count}
              </span>
            </button>
          );
        })}
      </div>
      {/* Indicação sutil de que há mais filtros à direita */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent sm:hidden"
      />
    </div>
  );
}
