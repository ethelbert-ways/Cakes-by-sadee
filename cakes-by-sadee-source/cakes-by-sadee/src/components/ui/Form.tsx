"use client";

import { Minus, Plus } from "lucide-react";
import { useId, type ReactNode } from "react";

/** Label + control + hint/error, wired with aria attributes */
export function Field({
  label,
  hint,
  error,
  optional,
  children,
  dark,
  className = "",
}: {
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  dark?: boolean;
  className?: string;
  children: (props: { id: string; "aria-describedby"?: string; "aria-invalid"?: boolean }) => ReactNode;
}) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errId = `${id}-err`;
  const describedBy = [hint ? hintId : null, error ? errId : null].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className={`mb-1.5 block text-[0.95rem] font-medium ${dark ? "text-on-dark" : "text-ganache"}`}>
        {label}
        {optional && <span className={`ml-1.5 font-normal ${dark ? "text-on-dark-muted" : "text-cocoa-2"}`}>(optional)</span>}
      </label>
      {children({ id, "aria-describedby": describedBy, "aria-invalid": error ? true : undefined })}
      {hint && !error && (
        <p id={hintId} className={`mt-1.5 text-sm ${dark ? "text-on-dark-muted" : "text-cocoa-2"}`}>
          {hint}
        </p>
      )}
      {error && (
        <p id={errId} className={`mt-1.5 text-sm font-medium ${dark ? "text-[#f0b2a9]" : "text-rose"}`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/** A group of radio "chips" */
export function Choices<T extends string | number>({
  legend,
  name,
  options,
  value,
  onChange,
  dark,
  error,
  hint,
  render,
}: {
  legend: string;
  name: string;
  options: readonly T[];
  value: T | null | undefined;
  onChange: (v: T) => void;
  dark?: boolean;
  error?: string;
  hint?: string;
  render?: (v: T) => ReactNode;
}) {
  const id = useId();
  return (
    <fieldset aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}>
      <legend className={`mb-2 text-[0.95rem] font-medium ${dark ? "text-on-dark" : "text-ganache"}`}>{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={String(o)} className={`chip text-[0.95rem] ${dark ? "chip-dark text-on-dark" : "text-ganache"}`}>
            <input
              type="radio"
              className="sr-only"
              name={name}
              value={String(o)}
              checked={value === o}
              onChange={() => onChange(o)}
            />
            {render ? render(o) : String(o)}
          </label>
        ))}
      </div>
      {hint && !error && (
        <p id={`${id}-hint`} className={`mt-2 text-sm ${dark ? "text-on-dark-muted" : "text-cocoa-2"}`}>
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-err`} role="alert" className={`mt-2 text-sm font-medium ${dark ? "text-[#f0b2a9]" : "text-rose"}`}>
          {error}
        </p>
      )}
    </fieldset>
  );
}

export function Stepper({
  value,
  onChange,
  label,
  min = 1,
  max = 99,
  dark,
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  min?: number;
  max?: number;
  dark?: boolean;
}) {
  const btn = `grid size-11 place-items-center rounded-full transition disabled:opacity-35 ${
    dark ? "hover:bg-on-dark/10" : "hover:bg-cream-2"
  }`;
  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full border p-0.5 ${
        dark ? "border-on-dark/25" : "border-cocoa/25 bg-butter"
      }`}
      role="group"
      aria-label={label}
    >
      <button type="button" className={btn} onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`Decrease ${label.toLowerCase()}`}>
        <Minus className="size-4" aria-hidden />
      </button>
      <output className="min-w-8 text-center font-medium tabular-nums" aria-live="polite">
        {value}
      </output>
      <button type="button" className={btn} onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`Increase ${label.toLowerCase()}`}>
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  );
}

/** Today's date as YYYY-MM-DD in the customer's timezone, for min= on date inputs */
export function todayISO() {
  const d = new Date();
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
}
