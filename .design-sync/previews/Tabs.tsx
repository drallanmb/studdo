import { Tabs } from "@studdo/ui";

const items = [
  { id: "tarefa", label: "Tarefa", hint: "Organize a rotina sem perder o ritmo." },
  { id: "tutor", label: "Tutor", hint: "Tire duvidas com pistas passo a passo." },
  { id: "jogo", label: "Jogo", hint: "Pratique com desafios rapidos e leves." },
];

export const Vertical = () => (
  <div style={{ maxWidth: 360 }}>
    <Tabs items={items} label="Demonstracao do produto" onChange={() => {}} value="tutor" />
  </div>
);

export const Horizontal = () => (
  <Tabs
    items={items}
    label="Demonstracao do produto"
    onChange={() => {}}
    orientation="horizontal"
    value="tarefa"
  />
);

export const SemApoio = () => (
  <div style={{ maxWidth: 360 }}>
    <Tabs
      items={[
        { id: "7-9", label: "7 a 9 anos" },
        { id: "10-12", label: "10 a 12 anos" },
        { id: "13", label: "13 anos ou mais" },
      ]}
      label="Faixa etaria"
      onChange={() => {}}
      value="10-12"
    />
  </div>
);
