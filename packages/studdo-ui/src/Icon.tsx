import { cx } from "./types";

export type IconName =
  | "menu"
  | "timer"
  | "play"
  | "pause"
  | "reset"
  | "close"
  | "feedback"
  /* Os tres da barra de composicao do tutor. Estavam desenhados inline na
   * tela, com traco 2.3 - nem 2.5 nem 2.75, so um valor que ninguem decidiu. */
  | "attach"
  | "voice"
  | "send";

export type IconProps = {
  name: IconName;
  /** Lado da caixa em px. O sistema usa 18. */
  size?: number;
  /** Rotulo acessivel. Omitir marca o icone como decorativo. */
  title?: string;
  className?: string;
};

/** Icone de interface: viewBox 24, traco 2.5, sem preenchimento. Vive dentro
 * de botao - e o que se aperta. */
export function Icon({ name, size = 18, title, className }: IconProps) {
  const common = {
    className: cx("sd-icon", className),
    height: size,
    viewBox: "0 0 24 24",
    width: size,
    ...(title
      ? { role: "img" as const, "aria-label": title }
      : { "aria-hidden": true as const }),
  };

  if (name === "menu")
    return (
      <svg {...common}>
        <path d="M5 7h14M5 12h14M5 17h14" strokeLinecap="round" strokeWidth="2.5" />
      </svg>
    );

  if (name === "timer")
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.25" strokeWidth="2.5" />
        <path
          d="M12 7.5V12l3 2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.5"
        />
      </svg>
    );

  if (name === "play")
    return (
      <svg {...common} fill="currentColor" stroke="none">
        <path d="m8 5 11 7-11 7z" />
      </svg>
    );

  if (name === "pause")
    return (
      <svg {...common} fill="currentColor" stroke="none">
        <path d="M6.5 5.5h4v13h-4zM13.5 5.5h4v13h-4z" />
      </svg>
    );

  if (name === "reset")
    return (
      <svg {...common}>
        <path
          d="M6.5 8.5V4.75M6.5 4.75h3.75M6.5 4.75A8 8 0 1 1 4.1 13"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.5"
        />
      </svg>
    );

  if (name === "close")
    return (
      <svg {...common}>
        {/* 2.75 e nao 2.5: diagonais soltas leem mais finas que formas fechadas. */}
        <path d="m7 7 10 10M17 7 7 17" strokeLinecap="round" strokeWidth="2.75" />
      </svg>
    );

  if (name === "attach")
    return (
      <svg {...common}>
        <path
          d="m8.5 12.5 5.8-5.8a3 3 0 1 1 4.2 4.2l-7.4 7.4a5 5 0 0 1-7.1-7.1l7.3-7.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.5"
        />
      </svg>
    );

  if (name === "voice")
    return (
      <svg {...common}>
        <rect height="11" rx="4" strokeWidth="2.5" width="7" x="8.5" y="3" />
        <path
          d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6"
          strokeLinecap="round"
          strokeWidth="2.5"
        />
      </svg>
    );

  if (name === "send")
    return (
      <svg {...common}>
        {/* 2.75, pela mesma razao do fechar: o aviao e so diagonais. */}
        <path d="m4 4 17 8-17 8 3-8-3-8Z" strokeLinejoin="round" strokeWidth="2.75" />
        <path d="M7 12h14" strokeLinecap="round" strokeWidth="2.75" />
      </svg>
    );

  return (
    <svg {...common}>
      <path d="M5 5.5h14v10H11l-4.5 3v-3H5z" strokeLinejoin="round" strokeWidth="2.5" />
      <path d="M9 10.5h6" strokeLinecap="round" strokeWidth="2.5" />
    </svg>
  );
}
