import { Glyph } from "@studdo/ui";

export const Conjunto = () => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
    <Glyph glyph="?" />
    <Glyph glyph="↻" />
    <Glyph glyph="≋" />
    <Glyph glyph="✓" />
    <Glyph glyph="+" />
    <Glyph glyph="★" />
    <Glyph glyph="→" />
    <Glyph glyph="◎" />
  </div>
);

export const Tons = () => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
    <Glyph glyph="?" tone="white" />
    <Glyph glyph="★" tone="solar" />
    <Glyph glyph="✓" tone="sky" />
    <Glyph glyph="→" tone="lavender" />
  </div>
);

export const Tamanhos = () => (
  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
    <Glyph glyph="★" size="md" />
    <Glyph glyph="★" size="sm" />
  </div>
);
