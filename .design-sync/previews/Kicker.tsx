import { Kicker } from "@studdo/ui";

export const Padrao = () => <Kicker>Para cada fase</Kicker>;

export const AcimaDoTitulo = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
    <Kicker>Aprender com sentido</Kicker>
    <h2 className="sd-display" style={{ margin: 0, fontSize: 36, lineHeight: 1.02 }}>
      Um metodo que acompanha cada descoberta.
    </h2>
  </div>
);
