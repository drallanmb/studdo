type WordmarkProps = {
  /** `ink` para superfície clara, `light` para fundo escuro. O ponto é sempre
   *  amarelo — é o único elemento de cor da marca. */
  tone?: "ink" | "light";
  className?: string;
};

/** A marca da Studdo: o logotipo escrito, com o ponto final em amarelo.
 *  Sem símbolo, sem mascote — o Tud é personagem, não logo. */
export function Wordmark({ tone = "ink", className = "" }: WordmarkProps) {
  return (
    <span
      className={`font-display inline-flex items-baseline leading-none tracking-[-0.06em] ${
        tone === "light" ? "text-white" : "text-ink"
      } ${className}`}
    >
      studdo<span className="text-solar">.</span>
    </span>
  );
}
