import { cx } from "./types";

export type ElevacaoProps = {
  className?: string;
};

const caixa = {
  border: "3px solid var(--sd-ink)",
  borderRadius: "var(--sd-radius-lg)",
  background: "var(--sd-white)",
  boxShadow: "var(--sd-shadow-md)",
  padding: 20,
} as const;

/** Fundacao: o sistema tatil, a escala de sombra, as espessuras e os raios. */
export function Elevacao({ className }: ElevacaoProps) {
  return (
    <div className={cx("sd-root", className)} style={{ padding: 28, display: "flex", flexDirection: "column", gap: 28 }}>
      <section>
        <h3 className="sd-display" style={{ margin: "0 0 14px", fontSize: 20 }}>Os tres estados do controle</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 22 }}>
          {([
            ["Repouso", "5px 5px 0 var(--sd-ink)", "none"],
            ["Hover", "7px 7px 0 var(--sd-ink)", "translate(-2px, -2px)"],
            ["Active", "2px 2px 0 var(--sd-ink)", "translate(3px, 3px)"],
          ] as const).map(([nome, sombra, mover]) => (
            <div key={nome} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div
                style={{
                  display: "grid",
                  placeItems: "center",
                  height: 96,
                  border: "3px solid var(--sd-ink)",
                  borderRadius: "var(--sd-radius-md)",
                  background: "var(--sd-yellow)",
                  boxShadow: sombra,
                  transform: mover,
                }}
              >
                <span className="sd-display" style={{ fontSize: 18 }}>{nome}</span>
              </div>
              <p style={{ margin: 0, fontSize: 12, fontWeight: 700, lineHeight: 1.5, fontFamily: "ui-monospace, Consolas, monospace" }}>{sombra}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="sd-display" style={{ margin: "0 0 14px", fontSize: 20 }}>Escala de sombra — tres niveis</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 22 }}>
          {([
            ["sm", "var(--sd-shadow-sm)", "Chip, badge, icone"],
            ["md", "var(--sd-shadow-md)", "Card, botao, menu"],
            ["lg", "var(--sd-shadow-lg)", "Moldura, CTA final"],
          ] as const).map(([nome, sombra, uso]) => (
            <div key={nome} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "grid", placeItems: "center", height: 82, border: "3px solid var(--sd-ink)", borderRadius: "var(--sd-radius-md)", background: "var(--sd-white)", boxShadow: sombra }}>
                <span className="sd-display" style={{ fontSize: 20 }}>{nome}</span>
              </div>
              <p style={{ margin: 0, fontSize: 13, fontWeight: 700 }}>{uso}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={caixa}>
        <h3 className="sd-display" style={{ margin: "0 0 12px", fontSize: 20 }}>Espessura</h3>
        <div style={{ display: "flex", gap: 26, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <span style={{ width: 52, height: 52, border: "3px solid var(--sd-ink)", borderRadius: "var(--sd-radius-sm)", background: "var(--sd-yellow)" }} />
            <p style={{ margin: 0, fontSize: 13, fontWeight: 700, lineHeight: 1.4 }}><strong>3px</strong> — padrao absoluto.<br />Nao escala com o elemento.</p>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <span style={{ width: 52, height: 52, border: "2px solid var(--sd-ink)", borderRadius: "var(--sd-radius-sm)", background: "var(--sd-sky)" }} />
            <p style={{ margin: 0, fontSize: 13, fontWeight: 700, lineHeight: 1.4 }}><strong>2px</strong> — so ate 32px.<br />Chip, bolinha, trilha.</p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="sd-display" style={{ margin: "0 0 14px", fontSize: 20 }}>Raio</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 16 }}>
          {([
            ["pill", "var(--sd-radius-pill)", "Pilula, avatar, progresso"],
            ["sm 8px", "var(--sd-radius-sm)", "Chip, icone, item de menu"],
            ["md 12px", "var(--sd-radius-md)", "Botao"],
            ["lg 16px", "var(--sd-radius-lg)", "Card"],
            ["xl 24px", "var(--sd-radius-xl)", "Painel grande"],
          ] as const).map(([nome, raio, uso]) => (
            <div key={nome} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ height: 62, border: "3px solid var(--sd-ink)", borderRadius: raio, background: "var(--sd-yellow-soft)" }} />
              <p style={{ margin: 0, fontSize: 12.5, fontWeight: 700, lineHeight: 1.4 }}><strong>{nome}</strong><br />{uso}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
