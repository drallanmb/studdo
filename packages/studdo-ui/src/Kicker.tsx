import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./types";

export type KickerProps = {
  children: ReactNode;
  className?: string;
} & Omit<HTMLAttributes<HTMLSpanElement>, "className" | "children">;

/** Rotulo de secao: pilula amarela em caixa baixa, acima do H2. */
export function Kicker({ children, className, ...rest }: KickerProps) {
  return (
    <span className={cx("sd-kicker", className)} {...rest}>
      {children}
    </span>
  );
}
