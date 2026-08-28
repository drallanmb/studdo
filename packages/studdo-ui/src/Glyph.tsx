import { cx, toneClass, type Tone } from "./types";

export type GlyphProps = {
  /** Caractere tipografico do sistema. Nunca emoji. */
  glyph: string;
  tone?: Tone;
  size?: "sm" | "md";
  className?: string;
};

/** Glifo em quadrado de 44px. Marca conceito e nunca e clicavel - se for
 * clicavel, e icone. */
export function Glyph({ glyph, tone = "white", size = "md", className }: GlyphProps) {
  return (
    <span
      aria-hidden="true"
      className={cx("sd-glyph", size === "sm" && "sd-glyph--sm", toneClass(tone), className)}
    >
      {glyph}
    </span>
  );
}
