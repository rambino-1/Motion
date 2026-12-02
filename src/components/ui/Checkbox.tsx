"use client";

import { useId } from "react";
import { cx } from "./cx";

/** Large-target checkbox for consents. Never pre-ticked by this component. */
export function Checkbox({
  checked,
  onChange,
  children,
  error,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  children: React.ReactNode;
  error?: string;
}) {
  const id = useId();
  return (
    <div>
      <label
        htmlFor={id}
        className={cx(
          "glass flex min-h-14 cursor-pointer items-start gap-3 rounded-[18px] p-4 text-[0.9375rem] leading-snug",
          error && "ring-2 ring-[#C4302B]",
        )}
      >
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-e` : undefined}
          className="mt-0.5 size-6 shrink-0 accent-pink"
        />
        <span>{children}</span>
      </label>
      {error && (
        <p id={`${id}-e`} className="t-small mt-1.5 font-semibold text-[#C4302B]">
          {error}
        </p>
      )}
    </div>
  );
}
