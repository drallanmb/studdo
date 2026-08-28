import type { HTMLAttributes, ReactNode } from "react";
import { cx, toneClass, type Tone } from "./types";

export type ChipProps = {
  tone?: Tone;
  size?: "sm" | "md";
  /** Chip de conteudo nao tem sombra; kicker tem. Ver o componente Kicker. */
  elevated?: boolean;
  children: ReactNode;
  className?: string;
} & Omit<HTMLAttributes<HTMLSpanElement>, "className" | "children">;

/** Pilula de borda 2px. Marca atributo, nao acao. */
export function Chip({
  tone = "solar",
  size = "md",
  elevated = false,
  children,
  className,
  ...rest
}: ChipProps) {
  return (
    <span
      className={cx(
        "sd-chip",
        size === "sm" && "sd-chip--sm",
        elevated && "sd-chip--elevated",
        toneClass(tone),
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
