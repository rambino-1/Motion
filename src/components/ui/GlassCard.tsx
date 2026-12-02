import type { HTMLAttributes } from "react";
import { cx } from "./cx";

/** Frosted glass card: ~60% white, backdrop blur, 1px white border, 24px radius. */
export function GlassCard({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={cx("glass rounded-[24px] p-5", className)} />;
}
