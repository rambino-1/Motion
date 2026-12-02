"use client";

import { useId, type InputHTMLAttributes } from "react";
import { cx } from "./cx";
import { DirhamSymbol, formatAmount } from "./Dirham";

const INPUT =
  "glass min-h-14 w-full rounded-[18px] px-5 text-lg font-medium text-ink placeholder:text-grey " +
  "outline-none transition-shadow focus:ring-2 focus:ring-pink aria-invalid:ring-2 aria-invalid:ring-[#C4302B]";

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string };

export function TextField({ label, hint, error, className, ...props }: FieldProps) {
  const id = useId();
  return (
    <div className={cx("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="t-small font-semibold">
        {label}
      </label>
      <input
        id={id}
        {...props}
        aria-invalid={error ? true : undefined}
        aria-describedby={hint || error ? `${id}-d` : undefined}
        className={INPUT}
      />
      {(error || hint) && (
        <p id={`${id}-d`} className={cx("t-small", error ? "font-semibold text-[#C4302B]" : "text-grey")}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

/** Monthly AED amount. Dirham symbol on the left; digits stay Western and LTR. */
export function AmountField({
  label,
  hint,
  value,
  onValueChange,
}: {
  label: string;
  hint?: string;
  value: number | null;
  onValueChange: (v: number | null) => void;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="t-small font-semibold">
        {label}
      </label>
      <div dir="ltr" className={cx(INPUT, "flex items-center gap-2 focus-within:ring-2 focus-within:ring-pink")}>
        <span className="text-2xl font-bold">
          <DirhamSymbol />
        </span>
        <input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          aria-describedby={hint ? `${id}-d` : undefined}
          value={value === null ? "" : formatAmount(value)}
          onChange={(e) => {
            const digits = e.target.value.replace(/[^\d]/g, "").slice(0, 7);
            onValueChange(digits ? Number(digits) : null);
          }}
          placeholder="0"
          className="min-w-0 flex-1 bg-transparent text-2xl font-bold tabular-nums outline-none placeholder:text-grey"
        />
      </div>
      {hint && (
        <p id={`${id}-d`} className="t-small text-grey">
          {hint}
        </p>
      )}
    </div>
  );
}
