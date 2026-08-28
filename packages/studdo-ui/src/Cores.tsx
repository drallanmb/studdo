import { cx } from "./types";

const grupos = [
  {
    titulo: "Amarelo — a familia da acao",
    itens: [
      ["--sd-yellow", "#f2c46b", "CTA, destaque, estado selecionado"],
      ["--sd-yellow-soft", "#fbe7c2", "Faixa de secao, hover de menu"],
      ["--sd-cream", "#fffcf4", "Fundo de pagina e de secao neutra"],
      ["--sd-white", "#ffffff", "Superficie de card"],
    ],
  },
  {
    titulo: "Tinta — contorno e texto",
    itens: [
      ["--sd-ink", "#4a3220", "Toda borda, todo texto, toda sombra"],
      ["--sd-muted", "#7a6650", "Texto de apoio, legenda, kicker"],
    ],
  },
  {
    titulo: "Acentos",
    itens: [
      ["--sd-coral", "#ff6b4a", "Alerta, encerrar, contador"],
      ["--sd-sky", "#5bd6ff", "Fala do aluno, card secundario"],
      ["--sd-purple", "#6d4aff", "Anel de foco e grafico"],
    ],
  },
  {
    titulo: "Lavanda — apoio e contexto",
    itens: [
      ["--sd-lav-50", "#f7f4ff", "Superficie de conversa"],
      ["--sd-lav-100", "#f1edff", "Fundo de secao"],
      ["--sd-lav-200", "#d8c9ff", "Card de apoio"],
      ["--sd-lav-300", "#c9b9ff", "Card de destaque secundario"],
    ],
  },
];

export type CoresProps = {
  className?: string;
};

/** Fundacao: a paleta completa do sistema, com o token, o valor e onde cada
 * cor e usada de verdade. */
export function Cores({ className }: CoresProps) {
  return (
    <div className={cx("sd-root", className)} style={{ padding: 28, display: "flex", flexDirection: "column", gap: 28 }}>
      {grupos.map((g) => (
        <section key={g.titulo}>
          <h3 className="sd-display" style={{ margin: "0 0 14px", fontSize: 20 }}>{g.titulo}</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))", gap: 14 }}>
            {g.itens.map(([token, valor, uso]) => (
              <div
                key={token}
                style={{
                  border: "3px solid var(--sd-ink)",
                  borderRadius: "var(--sd-radius-lg)",
                  background: "var(--sd-white)",
                  boxShadow: "var(--sd-shadow-sm)",
                  overflow: "hidden",
                }}
              >
                <div style={{ height: 62, background: valor, borderBottom: "3px solid var(--sd-ink)" }} />
                <div style={{ padding: "10px 12px 12px" }}>
                  <p style={{ margin: 0, fontSize: 12.5, fontWeight: 700, fontFamily: "ui-monospace, Consolas, monospace" }}>{token}</p>
                  <p className="sd-display" style={{ margin: "3px 0 0", fontSize: 15 }}>{valor}</p>
                  <p style={{ margin: "7px 0 0", fontSize: 12.5, fontWeight: 700, lineHeight: 1.35, color: "var(--sd-muted)" }}>{uso}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
      <p style={{ margin: 0, fontSize: 14, fontWeight: 700, lineHeight: 1.55, maxWidth: 700 }}>
        Borda e <strong>sempre</strong> tinta — nao existe borda colorida. Texto sobre amarelo,
        azul ou lavanda e tinta; sobre tinta ou roxo, e branco. Nenhum gradiente.
      </p>
    </div>
  );
}
