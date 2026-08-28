import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "./types";

export type ButtonVariant = "primary" | "secondary" | "inverse";

type Shared = {
  /** Amarelo e acao: use `primary` uma vez por bloco. */
  variant?: ButtonVariant;
  size?: "md" | "lg";
  children: ReactNode;
  className?: string;
};

export type ButtonProps = Shared &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export type ButtonLinkProps = Shared & { href: string } & Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    "className" | "children" | "href"
  >;

const classes = (variant: ButtonVariant, size: "md" | "lg", extra?: string) =>
  cx("sd-btn", "sd-tactile", "sd-btn--" + variant, size === "lg" && "sd-btn--lg", extra);

/** Botao. Altura minima de 48px - o piso de toque e requisito, nao estilo. */
export function Button({
  variant = "primary",
  size = "md",
  children,
  className,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button className={classes(variant, size, className)} type={type} {...rest}>
      {children}
    </button>
  );
}

/** Mesma anatomia do Button, renderizada como link. */
export function ButtonLink({
  variant = "primary",
  size = "md",
  children,
  className,
  ...rest
}: ButtonLinkProps) {
  return (
    <a className={classes(variant, size, className)} {...rest}>
      {children}
    </a>
  );
}
