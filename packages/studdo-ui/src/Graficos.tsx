import { Glyph, Icon } from ".";
import { cx } from "./types";

export type GraficosProps = {
  className?: string;
};

/** Fundacao: os tres niveis de grafico e a hierarquia de peso de traco que
 * faz os tres conviverem. */
export function Graficos({ className }: GraficosProps) {
  return (
    <div className={cx("sd-root", className)} style={{ padding: 28, display: "flex", flexDirection: "column", gap: 26 }}>
      <p style={{ margin: 0, fontSize: 15, fontWeight: 700, lineHeight: 1.55, maxWidth: 760 }}>
        Tudo que nao e texto nem componente cai em um destes tres niveis. A regra que mais
        importa: <strong>nunca dois niveis no mesmo lugar</strong> — um icone ao lado de um
        glifo na mesma lista faz a interface parecer montada por duas pessoas.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 20 }}>
        {([
          ["1", "Icone", "Acao", "var(--sd-yellow)", "Vive em botao e barra. E o que se aperta.", "viewBox 24 · traco 2.5 · sem fill · 18px"],
          ["2", "Glifo", "Conceito", "var(--sd-sky)", "Encabeca card de feature. Nunca clicavel.", "caractere · quadrado 44px · borda 3px"],
          ["3", "Ilustracao", "Narrativa", "var(--sd-coral)", "Personagem e objeto. Ocupa espaco proprio.", "contorno grosso proporcional · fill chapado"],
        ] as const).map(([n, nome, papel, cor, texto, spec]) => (
          <div key={n} style={{ border: "3px solid var(--sd-ink)", borderRadius: "var(--sd-radius-lg)", background: "var(--sd-white)", boxShadow: "var(--sd-shadow-md)", padding: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <span style={{ display: "grid", placeItems: "center", width: 40, height: 40, border: "3px solid var(--sd-ink)", borderRadius: "var(--sd-radius-sm)", background: cor, fontWeight: 900 }}>{n}</span>
              <div>
                <p className="sd-display" style={{ margin: 0, fontSize: 19 }}>{nome}</p>
                <p style={{ margin: 0, fontSize: 11.5, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--sd-purple)" }}>{papel}</p>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: 13.5, fontWeight: 700, lineHeight: 1.5 }}>{texto}</p>
            <p style={{ margin: "10px 0 0", fontSize: 11.5, fontWeight: 700, color: "var(--sd-muted)", lineHeight: 1.45, fontFamily: "ui-monospace, Consolas, monospace" }}>{spec}</p>
          </div>
        ))}
      </div>

      <section>
        <h3 className="sd-display" style={{ margin: "0 0 12px", fontSize: 20 }}>O conjunto de icones</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "center", color: "var(--sd-ink)" }}>
          {(["menu", "timer", "play", "pause", "reset", "close", "feedback"] as const).map((n) => (
            <div key={n} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, border: "3px solid var(--sd-ink)", borderRadius: "var(--sd-radius-md)", background: "var(--sd-white)", boxShadow: "var(--sd-shadow-sm)", padding: "14px 16px 10px" }}>
              <Icon name={n} size={26} title={n} />
              <span style={{ fontSize: 11.5, fontWeight: 900 }}>{n}</span>
            </div>
          ))}
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 13.5, fontWeight: 700, lineHeight: 1.5, maxWidth: 760 }}>
          Traco aberto para estado e contorno; preenchido so em play e pause, onde a silhueta
          cheia le mais rapido. O <strong>close usa 2.75</strong> e nao 2.5: duas diagonais
          soltas leem mais finas que formas fechadas do mesmo peso.
        </p>
      </section>

      <section>
        <h3 className="sd-display" style={{ margin: "0 0 12px", fontSize: 20 }}>Glifos em uso</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {["?", "↻", "≋", "✓", "+", "★", "→", "◎", "⌁"].map((g) => (
            <Glyph glyph={g} key={g} />
          ))}
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 13.5, fontWeight: 700, lineHeight: 1.5, maxWidth: 760 }}>
          Um glifo por conceito do metodo. Vem da fonte, entao herdam peso e cor de graca e
          nunca desalinham. <strong>Emoji nao entra</strong> — traz cor propria e quebra o contorno.
        </p>
      </section>

      <section>
        <h3 className="sd-display" style={{ margin: "0 0 12px", fontSize: 20 }}>Hierarquia de peso</h3>
        <p style={{ margin: 0, fontSize: 13.5, fontWeight: 700, lineHeight: 1.55, maxWidth: 760 }}>
          Borda de componente (3px absolutos, nao escala) e mais pesada que traco de icone
          (2.5 em viewBox 24, cerca de 1,9px na tela); contorno de ilustracao (proporcional)
          e mais pesado que a borda. Inverter qualquer par faz o grafico brigar com o container.
        </p>
      </section>
    </div>
  );
}
