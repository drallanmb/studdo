import { Card, Glyph } from "@studdo/ui";

export const Padrao = () => (
  <Card style={{ maxWidth: 360 }}>
    <Glyph glyph="?" />
    <h3 className="sd-display" style={{ margin: "20px 0 0", fontSize: 24 }}>
      Perguntas que guiam
    </h3>
    <p style={{ margin: "10px 0 0", fontWeight: 700, lineHeight: 1.6 }}>
      Cada pergunta ajuda a crianca a pensar, testar ideias e chegar a resposta.
    </p>
  </Card>
);

export const Tons = () => (
  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 20 }}>
    <Card tone="solar">
      <p className="sd-display" style={{ margin: 0, fontSize: 20 }}>solar</p>
      <p style={{ margin: "8px 0 0", fontWeight: 700 }}>Destaque e acao.</p>
    </Card>
    <Card tone="sky">
      <p className="sd-display" style={{ margin: 0, fontSize: 20 }}>sky</p>
      <p style={{ margin: "8px 0 0", fontWeight: 700 }}>Fala do aluno.</p>
    </Card>
    <Card tone="lavender">
      <p className="sd-display" style={{ margin: 0, fontSize: 20 }}>lavender</p>
      <p style={{ margin: "8px 0 0", fontWeight: 700 }}>Apoio e contexto.</p>
    </Card>
  </div>
);

export const Elevacao = () => (
  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 24 }}>
    <Card elevation="sm">
      <p className="sd-display" style={{ margin: 0, fontSize: 20 }}>sm</p>
      <p style={{ margin: "8px 0 0", fontWeight: 700 }}>Chip, badge, icone.</p>
    </Card>
    <Card elevation="md">
      <p className="sd-display" style={{ margin: 0, fontSize: 20 }}>md</p>
      <p style={{ margin: "8px 0 0", fontWeight: 700 }}>Card e botao.</p>
    </Card>
    <Card elevation="lg">
      <p className="sd-display" style={{ margin: 0, fontSize: 20 }}>lg</p>
      <p style={{ margin: "8px 0 0", fontWeight: 700 }}>Moldura e CTA final.</p>
    </Card>
  </div>
);
