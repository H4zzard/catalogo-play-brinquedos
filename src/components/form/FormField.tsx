import { AlertCircle } from "lucide-react";
import type { ReactNode } from "react";

export const inputClass = (invalid: boolean) =>
  `block h-12 w-full min-w-0 rounded-xl border bg-white px-4 text-base text-ink outline-none transition placeholder:text-slate-400 scroll-mt-28 scroll-mb-32 focus:ring-4 ${
    invalid
      ? "border-brand-red focus:border-brand-red focus:ring-brand-red/15"
      : "border-slate-300 focus:border-brand-blue focus:ring-brand-blue/15"
  }`;

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

export function FormField({
  id,
  label,
  required,
  hint,
  error,
  children,
  className = "",
}: FormFieldProps) {
  return (
    <div className={`flex min-w-0 flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-[15px] font-bold text-ink">
        {label}
        {required ? (
          <span className="text-brand-red" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="font-semibold text-muted"> (opcional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      )}
      <FieldError id={`${id}-erro`} message={error} />
    </div>
  );
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="flex items-start gap-1.5 text-sm font-semibold text-brand-red">
      <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      {message}
    </p>
  );
}

/** aria-* padrão para um campo com possível erro/dica. */
export function fieldA11y(id: string, error?: string, hasHint = false) {
  const describedBy = [error ? `${id}-erro` : null, hasHint && !error ? `${id}-hint` : null]
    .filter(Boolean)
    .join(" ");
  return {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy || undefined,
  } as const;
}

export function FormSection({
  title,
  icon,
  children,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <fieldset className="min-w-0 rounded-3xl bg-white p-4 shadow-card ring-1 ring-line sm:p-6">
      <legend className="float-left mb-4 flex w-full items-center gap-2.5 text-lg font-extrabold text-ink">
        <span className="grid size-9 place-items-center rounded-xl bg-brand-blue-soft text-brand-blue">
          {icon}
        </span>
        {title}
      </legend>
      <div className="clear-both flex flex-col gap-4">{children}</div>
    </fieldset>
  );
}
