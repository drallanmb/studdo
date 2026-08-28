import { cx } from "./types";

const escala = [
  ["Hero H1", "40 / 64px", "0.98", true, "Aprender pode clicar."],
  ["H2 de secao", "32 / 42px", "1.02", true, "Um metodo que acompanha cada descoberta."],
  ["H3 de card", "24px", "1.15", true, "Perguntas que guiam"],
  ["Lead", "18px peso 700", "1.6", false, "A Studdo transforma cada duvida em uma conversa guiada."],
  ["Corpo", "16 / 14px", "1.6", false, "O conteudo importante reaparece antes de cair no esquecimento."],
];

export type TipografiaProps = {
  className?: string;
};

/** Fundacao: as duas familias, as duas gorduras e a escala completa. */
export function Tipografia({ className }: TipografiaProps) {
  return (
    <div className={cx("sd-root", className)} style={{ padding: 28, display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 18 }}>
        <div style={{ border: "3px solid var(--sd-ink)", borderRadius: "var(--sd-radius-lg)", background: "var(--sd-white)", boxShadow: "var(--sd-shadow-md)", padding: 20 }}>
          <p style={{ margin: "0 0 8px", fontSize: 12, fontWeight: 700, color: "var(--sd-purple)", fontFamily: "ui-monospace, Consolas, monospace" }}>--sd-font-display</p>
          <p className="sd-display" style={{ margin: 0, fontSize: 38, lineHeight: 1 }}>Aa Bb Cc</p>
          <p style={{ margin: "10px 0 0", fontSize: 13, fontWeight: 700, lineHeight: 1.45 }}>Baloo 2 · peso 900 · tracking −0.045em<br />Titulo e rotulo de aba.</p>
        </div>
        <div style={{ border: "3px solid var(--sd-ink)", borderRadius: "var(--sd-radius-lg)", background: "var(--sd-white)", boxShadow: "var(--sd-shadow-md)", padding: 20 }}>
          <p style={{ margin: "0 0 8px", fontSize: 12, fontWeight: 700, color: "var(--sd-purple)", fontFamily: "ui-monospace, Consolas, monospace" }}>--sd-font-body</p>
          <p style={{ margin: 0, fontSize: 38, fontWeight: 700, lineHeight: 1 }}>Aa Bb Cc</p>
          <p style={{ margin: "10px 0 0", fontSize: 13, fontWeight: 700, lineHeight: 1.45 }}>Nunito · pesos 700 e 900<br />Todo o resto.</p>
        </div>
      </div>

      {escala.map(([papel, tamanho, altura, display, exemplo]) => (
        <div
          key={String(papel)}
          style={{
            display: "grid",
            gridTemplateColumns: "170px minmax(0, 1fr)",
            gap: 18,
            alignItems: "center",
            border: "3px solid var(--sd-ink)",
            borderRadius: "var(--sd-radius-lg)",
            background: "var(--sd-white)",
            boxShadow: "var(--sd-shadow-md)",
            padding: "16px 18px",
          }}
        >
          <div>
            <p className="sd-display" style={{ margin: 0, fontSize: 15 }}>{papel}</p>
            <p style={{ margin: "4px 0 0", fontSize: 11.5, fontWeight: 700, color: "var(--sd-muted)", lineHeight: 1.4, fontFamily: "ui-monospace, Consolas, monospace" }}>
              {tamanho}<br />leading {altura}
            </p>
          </div>
          {display ? (
            <p className="sd-display" style={{ margin: 0, fontSize: 30, lineHeight: 1.05 }}>{exemplo}</p>
          ) : (
            <p style={{ margin: 0, fontSize: 16, fontWeight: 700, lineHeight: 1.55 }}>{exemplo}</p>
          )}
        </div>
      ))}

      <p style={{ margin: 0, fontSize: 14, fontWeight: 700, lineHeight: 1.55, maxWidth: 700 }}>
        Piso de <strong>14px</strong> em conteudo real. Tracking negativo em display, positivo
        em caixa alta, nenhum em texto corrido.
      </p>
    </div>
  );
}
