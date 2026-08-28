import { Button, Icon } from "@studdo/ui";

export const Conjunto = () => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center", color: "var(--sd-ink)" }}>
    <Icon name="menu" size={28} title="Menu" />
    <Icon name="timer" size={28} title="Timer" />
    <Icon name="play" size={28} title="Focar" />
    <Icon name="pause" size={28} title="Pausar" />
    <Icon name="reset" size={28} title="Reiniciar" />
    <Icon name="close" size={28} title="Fechar" />
    <Icon name="feedback" size={28} title="Enviar feedback" />
  </div>
);

export const DentroDoBotao = () => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
    <Button variant="primary">
      <Icon name="play" /> Focar
    </Button>
    <Button variant="secondary">
      <Icon name="reset" /> Reiniciar
    </Button>
    <Button variant="inverse">
      <Icon name="close" /> Finalizar
    </Button>
  </div>
);

export const Tamanhos = () => (
  <div style={{ display: "flex", gap: 20, alignItems: "center", color: "var(--sd-ink)" }}>
    <Icon name="timer" size={18} title="18px, o padrao do sistema" />
    <Icon name="timer" size={24} title="24px" />
    <Icon name="timer" size={32} title="32px" />
  </div>
);
