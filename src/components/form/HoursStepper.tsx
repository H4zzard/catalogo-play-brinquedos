"use client";

import { Minus, Plus } from "lucide-react";
import { MAX_HOURS, MIN_HOURS } from "@/lib/quote";

interface HoursStepperProps {
  id: string;
  value: number;
  onChange: (value: number) => void;
}

/** Controle de horas: mínimo de 3 horas, não permite valores menores. */
export function HoursStepper({ id, value, onChange }: HoursStepperProps) {
  const canDecrease = value > MIN_HOURS;
  const canIncrease = value < MAX_HOURS;
  const buttonClass =
    "grid size-12 shrink-0 place-items-center rounded-xl bg-brand-blue-soft text-brand-blue transition hover:bg-brand-blue hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 disabled:active:scale-100";

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(Math.max(MIN_HOURS, value - 1))}
        disabled={!canDecrease}
        aria-label="Diminuir uma hora"
        aria-controls={id}
      >
        <Minus aria-hidden="true" className="size-5" strokeWidth={3} />
      </button>
      <output
        id={id}
        aria-live="polite"
        className="flex h-12 min-w-0 flex-1 items-center justify-center rounded-xl border border-slate-300 bg-white text-lg font-extrabold text-ink tabular-nums"
      >
        {value} horas
      </output>
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(Math.min(MAX_HOURS, value + 1))}
        disabled={!canIncrease}
        aria-label="Aumentar uma hora"
        aria-controls={id}
      >
        <Plus aria-hidden="true" className="size-5" strokeWidth={3} />
      </button>
    </div>
  );
}
