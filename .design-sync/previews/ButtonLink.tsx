import { ButtonLink } from "@studdo/ui";

export const Link = () => <ButtonLink href="#demo">Conhecer o tutor</ButtonLink>;

export const Variantes = () => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
    <ButtonLink href="#demo" variant="primary">Experimentar</ButtonLink>
    <ButtonLink href="#familias" variant="secondary">Para familias</ButtonLink>
    <ButtonLink href="#planos" variant="inverse">Testar gratis</ButtonLink>
  </div>
);
