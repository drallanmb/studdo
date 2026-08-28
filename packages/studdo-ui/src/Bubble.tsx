import type { ReactNode } from "react";
import { cx } from "./types";

export type BubbleProps = {
  /** Tutor a esquerda, aluno a direita. O canto reto marca quem fala. */
  from: "tutor" | "student";
  children: ReactNode;
  className?: string;
};

/** Balao de conversa do tutor. */
export function Bubble({ from, children, className }: BubbleProps) {
  return (
    <p className={cx("sd-bubble", "sd-bubble--" + from, className)}>{children}</p>
  );
}
