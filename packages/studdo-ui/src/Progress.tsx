import { cx, toneClass, type Tone } from "./types";

export type ProgressProps = {
  value: number;
  max?: number;
  /** `bar` e continuo; `segments` divide em blocos, um por etapa. */
  variant?: "bar" | "segments";
  /** Tom de cada bloco preenchido, na ordem. So em `segments`. */
  segmentTones?: Tone[];
  /** Descricao para leitor de tela. Sem ela o progresso e invisivel. */
  label: string;
  className?: string;
};

/** Barra de progresso acessivel. Trilha creme, preenchimento amarelo. */
export function Progress({
  value,
  max = 100,
  variant = "bar",
  segmentTones,
  label,
  className,
}: ProgressProps) {
  const safeMax = max > 0 ? max : 1;
  const clamped = Math.min(Math.max(value, 0), safeMax);

  if (variant === "segments") {
    const cells = Array.from({ length: safeMax }, (_, i) => i);
    return (
      <div
        aria-label={label}
        aria-valuemax={safeMax}
        aria-valuemin={0}
        aria-valuenow={clamped}
        className={cx("sd-segments", className)}
        role="progressbar"
        style={{ gridTemplateColumns: "repeat(" + safeMax + ", minmax(0, 1fr))" }}
      >
        {cells.map((i) => (
          <span
            className={cx(
              "sd-segments__cell",
              i < clamped && toneClass(segmentTones ? segmentTones[i] || "solar" : "solar"),
            )}
            key={i}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      aria-label={label}
      aria-valuemax={safeMax}
      aria-valuemin={0}
      aria-valuenow={clamped}
      className={cx("sd-progress", className)}
      role="progressbar"
    >
      <div
        className="sd-progress__fill"
        style={{ width: (clamped / safeMax) * 100 + "%" }}
      />
    </div>
  );
}
