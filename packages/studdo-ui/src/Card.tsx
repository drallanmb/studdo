import type { HTMLAttributes, ReactNode } from "react";
import { cx, toneClass, type Elevation, type Tone } from "./types";

export type CardProps = {
  tone?: Tone;
  elevation?: Elevation;
  /** Sobe 4px no hover. So para card que leva a algum lugar. */
  interactive?: boolean;
  children: ReactNode;
  className?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, "className" | "children">;

/** Superficie padrao: borda 3px, radius 16, sombra solida. */
export function Card({
  tone = "white",
  elevation = "md",
  interactive = false,
  children,
  className,
  ...rest
}: CardProps) {
  return (
    <div
      className={cx(
        "sd-card",
        "sd-card--" + elevation,
        toneClass(tone),
        interactive && "sd-card--interactive",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
