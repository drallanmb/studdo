import { Bubble } from "@studdo/ui";

export const Conversa = () => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      gap: 18,
      maxWidth: 460,
      padding: 22,
      background: "var(--sd-lav-50)",
      border: "3px solid var(--sd-ink)",
      borderRadius: 16,
    }}
  >
    <Bubble from="tutor">Antes de calcular: o que uma fracao representa para voce?</Bubble>
    <Bubble from="student">Uma parte de alguma coisa inteira.</Bubble>
    <Bubble from="tutor">Isso. Agora imagine oito fatias de pizza.</Bubble>
  </div>
);

export const Tutor = () => (
  <div style={{ maxWidth: 420 }}>
    <Bubble from="tutor">Qual parte da fracao ainda parece dificil?</Bubble>
  </div>
);

export const Aluno = () => (
  <div style={{ maxWidth: 420 }}>
    <Bubble from="student">Como comparar denominadores diferentes?</Bubble>
  </div>
);
