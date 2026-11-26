"use client";

import { CalendarHeart, CreditCard, UserRound } from "lucide-react";
import { formatPhoneBR } from "@/lib/phone";
import { BRAZIL_STATES, type QuoteErrors, type QuoteField, type QuoteFormData } from "@/lib/quote";
import { FormField, FormSection, fieldA11y, inputClass } from "./FormField";
import { HoursStepper } from "./HoursStepper";
import { PaymentSelector } from "./PaymentSelector";

interface EventFormProps {
  data: QuoteFormData;
  errors: QuoteErrors;
  todayISO: string;
  onChange: <K extends QuoteField>(field: K, value: QuoteFormData[K]) => void;
  onBlur: (field: QuoteField) => void;
}

/** Dados do cliente, do evento e forma de pagamento preferida. */
export function EventForm({ data, errors, todayISO, onChange, onBlur }: EventFormProps) {
  return (
    <div className="flex flex-col gap-4">
      <FormSection title="Seus dados" icon={<UserRound aria-hidden="true" className="size-5" />}>
        <FormField id="fullName" label="Nome completo" required error={errors.fullName}>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            autoCapitalize="words"
            enterKeyHint="next"
            placeholder="Seu nome e sobrenome"
            value={data.fullName}
            onChange={(e) => onChange("fullName", e.target.value)}
            onBlur={() => onBlur("fullName")}
            className={inputClass(Boolean(errors.fullName))}
            aria-required="true"
            {...fieldA11y("fullName", errors.fullName)}
          />
        </FormField>

        <FormField
          id="phone"
          label="WhatsApp com DDD"
          required
          error={errors.phone}
          hint="Usaremos este número para enviar o orçamento."
        >
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            enterKeyHint="next"
            placeholder="(81) 99999-9999"
            maxLength={15}
            value={data.phone}
            onChange={(e) => onChange("phone", formatPhoneBR(e.target.value))}
            onBlur={() => onBlur("phone")}
            className={inputClass(Boolean(errors.phone))}
            aria-required="true"
            {...fieldA11y("phone", errors.phone, true)}
          />
        </FormField>
      </FormSection>

      <FormSection
        title="Dados do evento"
        icon={<CalendarHeart aria-hidden="true" className="size-5" />}
      >
        <div className="grid grid-cols-1 gap-4 min-[380px]:grid-cols-2">
          <FormField id="eventDate" label="Data do evento" required error={errors.eventDate}>
            <input
              id="eventDate"
              name="eventDate"
              type="date"
              min={todayISO}
              value={data.eventDate}
              onChange={(e) => onChange("eventDate", e.target.value)}
              onBlur={() => onBlur("eventDate")}
              className={inputClass(Boolean(errors.eventDate))}
              aria-required="true"
              {...fieldA11y("eventDate", errors.eventDate)}
            />
          </FormField>

          <FormField id="startTime" label="Horário de início" required error={errors.startTime}>
            <input
              id="startTime"
              name="startTime"
              type="time"
              value={data.startTime}
              onChange={(e) => onChange("startTime", e.target.value)}
              onBlur={() => onBlur("startTime")}
              className={inputClass(Boolean(errors.startTime))}
              aria-required="true"
              {...fieldA11y("startTime", errors.startTime)}
            />
          </FormField>
        </div>

        <FormField
          id="hours"
          label="Quantidade de horas"
          required
          error={errors.hours}
          hint="Duração mínima de 3 horas."
        >
          <HoursStepper id="hours" value={data.hours} onChange={(v) => onChange("hours", v)} />
        </FormField>

        <div className="grid grid-cols-[minmax(0,1fr)_6.5rem] gap-3">
          <FormField id="city" label="Cidade" required error={errors.city}>
            <input
              id="city"
              name="city"
              type="text"
              autoComplete="address-level2"
              autoCapitalize="words"
              enterKeyHint="next"
              placeholder="Ex.: Recife"
              value={data.city}
              onChange={(e) => onChange("city", e.target.value)}
              onBlur={() => onBlur("city")}
              className={inputClass(Boolean(errors.city))}
              aria-required="true"
              {...fieldA11y("city", errors.city)}
            />
          </FormField>

          <FormField id="state" label="UF" required error={errors.state}>
            <select
              id="state"
              name="state"
              autoComplete="address-level1"
              value={data.state}
              onChange={(e) => onChange("state", e.target.value)}
              onBlur={() => onBlur("state")}
              className={`${inputClass(Boolean(errors.state))} bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' fill='none' stroke='%235a6478' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 8 5 5 5-5'/%3E%3C/svg%3E")] appearance-none bg-[position:right_0.6rem_center] bg-no-repeat pr-8 ${data.state ? "" : "text-slate-400"}`}
              aria-required="true"
              {...fieldA11y("state", errors.state)}
            >
              <option value="" disabled>
                UF
              </option>
              {BRAZIL_STATES.map((uf) => (
                <option key={uf} value={uf} className="text-ink">
                  {uf}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <FormField id="address" label="Bairro / endereço do evento" error={errors.address}>
          <input
            id="address"
            name="address"
            type="text"
            autoComplete="street-address"
            enterKeyHint="done"
            placeholder="Ex.: Boa Viagem, Rua…"
            value={data.address}
            onChange={(e) => onChange("address", e.target.value)}
            className={inputClass(false)}
          />
        </FormField>
      </FormSection>

      <FormSection
        title="Forma de pagamento preferida"
        icon={<CreditCard aria-hidden="true" className="size-5" />}
      >
        <PaymentSelector
          value={data.paymentMethod}
          error={errors.paymentMethod}
          onChange={(v) => onChange("paymentMethod", v)}
        />
      </FormSection>
    </div>
  );
}
