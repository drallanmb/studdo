import { Button } from "@studdo/ui";

export const Primario = () => <Button>Conhecer o tutor</Button>;

export const Variantes = () => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
    <Button variant="primary">Comecar agora</Button>
    <Button variant="secondary">Sou responsavel</Button>
    <Button variant="inverse">Testar gratis</Button>
  </div>
);

export const Tamanhos = () => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
    <Button size="md">Padrao 48px</Button>
    <Button size="lg">Grande 56px</Button>
  </div>
);

export const Desabilitado = () => (
  <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
    <Button>Disponivel</Button>
    <Button disabled>Indisponivel</Button>
  </div>
);
