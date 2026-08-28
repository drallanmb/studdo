import { Progress } from "@studdo/ui";

export const Barra = () => (
  <div style={{ maxWidth: 420 }}>
    <p style={{ margin: "0 0 10px", fontWeight: 900, fontSize: 13 }}>Nivel 1 - 40 XP</p>
    <Progress label="40 de 100 pontos de experiencia" value={40} />
  </div>
);

export const Etapas = () => (
  <div style={{ maxWidth: 420 }}>
    <p style={{ margin: "0 0 10px", fontWeight: 900, fontSize: 13 }}>Meta da sessao - 3 de 6</p>
    <Progress
      label="3 de 6 etapas concluidas"
      max={6}
      segmentTones={["solar", "sky", "coral"]}
      value={3}
      variant="segments"
    />
  </div>
);

export const Estagios = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 420 }}>
    <Progress label="Comecando: 10 por cento" value={10} />
    <Progress label="Metade do caminho: 55 por cento" value={55} />
    <Progress label="Concluido: 100 por cento" value={100} />
  </div>
);
