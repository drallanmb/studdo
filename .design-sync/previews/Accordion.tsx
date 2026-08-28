import { Accordion } from "@studdo/ui";

const faq = [
  {
    id: "resposta",
    question: "O tutor da a resposta?",
    answer: "Nao. Ele oferece pistas e faz a pergunta certa ate a crianca chegar sozinha.",
  },
  {
    id: "idades",
    question: "Para quais idades?",
    answer: "As trilhas se adaptam do Fundamental ao Ensino Medio.",
  },
  {
    id: "instalar",
    question: "Precisa instalar?",
    answer: "Nao. Funciona direto no navegador.",
  },
];

export const Fechado = () => (
  <div style={{ maxWidth: 560 }}>
    <Accordion items={faq} />
  </div>
);

export const ComItemAberto = () => (
  <div style={{ maxWidth: 560 }}>
    <Accordion defaultOpenId="resposta" items={faq} />
  </div>
);
