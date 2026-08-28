"use client";

import { useState } from "react";

import {
  Accordion,
  Bubble,
  Button,
  ButtonLink,
  Card,
  Chip,
  Glyph,
  Icon,
  Kicker,
  Progress,
  Tabs,
} from "@studdo/ui";
import "@studdo/ui/styles.css";

const tabItems = [
  { id: "tarefa", label: "Tarefa", hint: "Organize a rotina sem perder o ritmo." },
  { id: "tutor", label: "Tutor", hint: "Tire dúvidas com pistas passo a passo." },
  { id: "jogo", label: "Jogo", hint: "Pratique com desafios rápidos e leves." },
];

const faqItems = [
  { id: "a", question: "O tutor dá a resposta?", answer: "Não. Ele oferece pistas e faz a pergunta certa." },
  { id: "b", question: "Precisa instalar?", answer: "Não. Funciona direto no navegador." },
];

/** Página de prova da biblioteca. Renderiza cada componente com props reais
 *  para que dê para conferir a olho que o pacote funciona fora do app. */
export default function UiProofPage() {
  const [tab, setTab] = useState("tutor");

  return (
    <main className="sd-root" style={{ minHeight: "100vh", padding: "48px 32px" }}>
      <div style={{ margin: "0 auto", maxWidth: 1080, display: "flex", flexDirection: "column", gap: 40 }}>
        <header style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Kicker>@studdo/ui</Kicker>
          <h1 className="sd-display" style={{ margin: 0, fontSize: 46, lineHeight: 0.98 }}>
            A biblioteca, renderizando.
          </h1>
        </header>

        <section style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          <Button variant="primary">Conhecer o tutor</Button>
          <Button variant="secondary">Sou responsável</Button>
          <ButtonLink href="#" variant="inverse">Testar grátis →</ButtonLink>
          <Button variant="primary" size="lg">
            <Icon name="play" /> Focar
          </Button>
          <Button variant="secondary" disabled>Indisponível</Button>
        </section>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 24 }}>
          <Card tone="solar" elevation="lg" interactive>
            <Glyph glyph="?" />
            <h3 className="sd-display" style={{ margin: "20px 0 0", fontSize: 24 }}>Perguntas que guiam</h3>
            <p style={{ margin: "10px 0 0", fontWeight: 700, lineHeight: 1.6 }}>
              Cada pergunta ajuda a criança a chegar à resposta.
            </p>
          </Card>
          <Card tone="sky">
            <Glyph glyph="↻" tone="white" />
            <h3 className="sd-display" style={{ margin: "20px 0 0", fontSize: 24 }}>Revisão no tempo certo</h3>
            <p style={{ margin: "10px 0 0", fontWeight: 700, lineHeight: 1.6 }}>
              O conteúdo reaparece antes de cair no esquecimento.
            </p>
          </Card>
          <Card tone="lavender" elevation="sm">
            <Glyph glyph="≋" />
            <h3 className="sd-display" style={{ margin: "20px 0 0", fontSize: 24 }}>Ritmo de cada criança</h3>
            <p style={{ margin: "10px 0 0", fontWeight: 700, lineHeight: 1.6 }}>
              A trilha se adapta aos avanços e às pausas.
            </p>
          </Card>
        </section>

        <section style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
          <Chip>✓ Leitura leve</Chip>
          <Chip tone="sky">✓ Missões curtas</Chip>
          <Chip tone="white" size="sm">Tempo real</Chip>
          <Chip tone="solar" elevated>Com sombra</Chip>
          <Icon name="menu" size={24} title="Menu" />
          <Icon name="timer" size={24} title="Timer" />
          <Icon name="reset" size={24} title="Reiniciar" />
          <Icon name="close" size={24} title="Fechar" />
          <Icon name="feedback" size={24} title="Feedback" />
        </section>

        <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <Card>
            <p style={{ margin: "0 0 10px", fontWeight: 900, fontSize: 13 }}>Nível 1 · 40 XP</p>
            <Progress label="40 de 100 pontos" value={40} />
            <p style={{ margin: "22px 0 10px", fontWeight: 900, fontSize: 13 }}>Meta da sessão · 3 / 6</p>
            <Progress
              label="3 de 6 etapas"
              max={6}
              segmentTones={["solar", "sky", "coral"]}
              value={3}
              variant="segments"
            />
          </Card>
          <Card tone="cream">
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <Bubble from="tutor">Antes de calcular: o que uma fração representa para você?</Bubble>
              <Bubble from="student">Uma parte de alguma coisa inteira.</Bubble>
            </div>
          </Card>
        </section>

        <section style={{ display: "grid", gridTemplateColumns: "360px 1fr", gap: 24 }}>
          <Tabs
            controls="painel"
            items={tabItems}
            label="Demonstração"
            onChange={setTab}
            value={tab}
          />
          <Card id="painel" tone="soft">
            <p className="sd-display" style={{ margin: 0, fontSize: 22 }}>
              Aba ativa: {tabItems.find((t) => t.id === tab)?.label}
            </p>
            <p style={{ margin: "10px 0 0", fontWeight: 700 }}>
              As setas do teclado navegam entre as abas.
            </p>
          </Card>
        </section>

        <section>
          <Accordion defaultOpenId="a" items={faqItems} />
        </section>
      </div>
    </main>
  );
}
