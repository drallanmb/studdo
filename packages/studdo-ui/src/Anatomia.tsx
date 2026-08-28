import { Accordion, Bubble, Button, Card, Chip, Kicker, Progress, Tabs } from ".";
import { cx } from "./types";

export type AnatomiaProps = {
  className?: string;
};

function Peca({ titulo, spec, children }: { titulo: string; spec: string; children: React.ReactNode }) {
  return (
    <section
      style={{
        border: "3px solid var(--sd-ink)",
        borderRadius: "var(--sd-radius-lg)",
        background: "var(--sd-white)",
        boxShadow: "var(--sd-shadow-md)",
        padding: 22,
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      <h3 className="sd-display" style={{ margin: 0, fontSize: 20 }}>{titulo}</h3>
      <div>{children}</div>
      <p style={{ margin: 0, fontSize: 12, fontWeight: 700, lineHeight: 1.55, color: "var(--sd-muted)", fontFamily: "ui-monospace, Consolas, monospace" }}>{spec}</p>
    </section>
  );
}

/** Fundacao: a anatomia de cada componente com os numeros exatos que o codigo
 * usa em producao. */
export function Anatomia({ className }: AnatomiaProps) {
  return (
    <div className={cx("sd-root", className)} style={{ padding: 28, display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 22 }}>
      <Peca titulo="Botao" spec="min-height 48px · padding 12px 24px · radius 12 · peso 900 · caixa alta · tracking 0.06em · sombra 5px">
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Button variant="primary">Primario</Button>
          <Button variant="secondary">Secundario</Button>
          <Button variant="inverse">Inverso</Button>
        </div>
      </Peca>

      <Peca titulo="Card" spec="borda 3px · radius 16 · padding 24 · sombra sm 3px / md 5px / lg 8px">
        <Card tone="solar" elevation="md">
          <p className="sd-display" style={{ margin: 0, fontSize: 18 }}>Superficie</p>
          <p style={{ margin: "8px 0 0", fontSize: 14, fontWeight: 700 }}>Borda 3px e sombra solida.</p>
        </Card>
      </Peca>

      <Peca titulo="Kicker e chip" spec="kicker: borda 2px, sombra 3px, 12.5px, tracking 0.12em · chip: borda 2px, sem sombra">
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <Kicker>Para cada fase</Kicker>
          <Chip>Leitura leve</Chip>
          <Chip tone="sky" size="sm">Compacto</Chip>
        </div>
      </Peca>

      <Peca titulo="Progresso" spec="altura 16px · borda 3px · trilha creme · preenchimento amarelo · segmentos com borda 2px">
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Progress label="Exemplo: 60 por cento" value={60} />
          <Progress label="Exemplo: 3 de 6 etapas" max={6} segmentTones={["solar", "sky", "coral"]} value={3} variant="segments" />
        </div>
      </Peca>

      <Peca titulo="Abas" spec="selecionada: translate(-4px, -4px) + sombra 6px · inativa: branca, hover em soft">
        <Tabs
          items={[{ id: "a", label: "Selecionada", hint: "Levanta 4px." }, { id: "b", label: "Inativa", hint: "Fica no lugar." }]}
          label="Anatomia das abas"
          onChange={() => {}}
          value="a"
        />
      </Peca>

      <Peca titulo="Balao" spec="borda 3px · sombra 4px · um canto reto marca quem fala: tutor embaixo-esquerda, aluno embaixo-direita">
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Bubble from="tutor">Fala do tutor.</Bubble>
          <Bubble from="student">Fala do aluno.</Bubble>
        </div>
      </Peca>

      <Peca titulo="Accordion" spec="summary min-height 64px · divisor interno 2px · o sinal gira 45 graus ao abrir">
        <Accordion defaultOpenId="x" items={[{ id: "x", question: "Aberto", answer: "O divisor interno tem 2px, nao 3px." }, { id: "y", question: "Fechado", answer: "" }]} />
      </Peca>

      <Peca titulo="Alvo de toque" spec="piso de 44px em qualquer controle · CTA vai a 48px · requisito de acessibilidade, nao estetica">
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <span style={{ display: "grid", placeItems: "center", width: 44, height: 44, border: "3px solid var(--sd-ink)", borderRadius: "var(--sd-radius-sm)", background: "var(--sd-sky)", fontWeight: 900 }}>44</span>
          <span style={{ display: "grid", placeItems: "center", width: 48, height: 48, border: "3px solid var(--sd-ink)", borderRadius: "var(--sd-radius-sm)", background: "var(--sd-yellow)", fontWeight: 900 }}>48</span>
        </div>
      </Peca>
    </div>
  );
}
