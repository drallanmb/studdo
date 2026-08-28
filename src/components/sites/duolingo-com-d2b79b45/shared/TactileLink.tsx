import type { AnchorHTMLAttributes, PropsWithChildren } from "react";

type TactileLinkProps = PropsWithChildren<
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    tone?: "yellow" | "white" | "dark";
  }
>;

const tones = {
  yellow: "bg-solar text-ink",
  white: "bg-white text-ink",
  dark: "bg-ink text-white",
};

export function TactileLink({
  children,
  className = "",
  tone = "yellow",
  ...props
}: TactileLinkProps) {
  return (
    <a
      className={`tactile inline-flex min-h-12 items-center justify-center rounded-xl px-6 py-3 text-center text-sm font-black uppercase tracking-[0.08em] ${tones[tone]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
