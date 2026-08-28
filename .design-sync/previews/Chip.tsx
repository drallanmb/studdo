import { Chip } from "@studdo/ui";

export const Padrao = () => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
    <Chip>Leitura leve</Chip>
    <Chip>Missoes curtas</Chip>
    <Chip>Muito incentivo</Chip>
  </div>
);

export const Tons = () => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
    <Chip tone="solar">Matematica</Chip>
    <Chip tone="sky">Ciencias</Chip>
    <Chip tone="lavender">Historia</Chip>
    <Chip tone="white">Portugues</Chip>
  </div>
);

export const TamanhoESombra = () => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
    <Chip size="md">Tamanho padrao</Chip>
    <Chip size="sm">Compacto</Chip>
    <Chip elevated>Com sombra</Chip>
  </div>
);
