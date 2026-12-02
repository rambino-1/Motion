import type { ButtonHTMLAttributes } from "react";
import { cx } from "./cx";

type Variant = "primary" | "secondary" | "ghost";

const VARIANTS: Record<Variant, string> = {
  // Ink on pink = 5.7:1 (white on pink is only 3.3:1).
  primary: "bg-pink text-ink shadow-[0_6px_20px_rgb(255_61_139/0.35)] hover:brightness-105",
  secondary: "glass text-ink hover:bg-white/80",
  ghost: "bg-transparent text-ink underline-offset-4 hover:underline",
};

export function Button({
  variant = "primary",
  fullWidth = true,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; fullWidth?: boolean }) {
  return (
    <button
      type="button"
      {...props}
      className={cx(
        "inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-7 text-lg font-bold",
        "transition-[transform,filter,background-color] duration-150 active:scale-[0.98]",
        "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink",
        "disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100",
        fullWidth && "w-full",
        VARIANTS[variant],
        className,
      )}
    />
  );
}
