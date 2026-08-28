import type { Metadata } from "next";

// O design system vem primeiro: define os tokens --sd-* que o globals.css mapeia
// para os utilitários do Tailwind. packages/studdo-ui é a fonte de verdade.
import "@studdo/ui/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Studdo — aprender pensando",
  description:
    "Um tutor que usa perguntas, pistas e prática para transformar estudo em autonomia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
