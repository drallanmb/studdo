/* Glifo, não emoji (design.md §10). O sistema gráfico separa três níveis —
   ícone é o que se aperta, glifo marca conceito, ilustração narra — e emoji
   não é nenhum dos três: chega com cor, peso e desenho próprios, e ao lado de
   um contorno de 3px parece adesivo colado na tela.

   Todo caractere daqui está DENTRO da Baloo 2, verificado por medição no
   navegador. Isso importa mais do que parece: a Baloo cobre latino e pouco
   além, então símbolo bonito escolhido no olho (↺, ∴, ⊕, ◔, ★, →) cai numa
   fonte de sistema e entra na grade com outro peso de traço. Numa fileira de
   sete matérias, quatro na Baloo e três no fallback, dá pra ver.

   Cada passo do wizard usa uma família diferente, e é isso que deixa ler de
   relance em qual etapa se está: matéria = marca do campo, idade = o número
   da faixa, profundidade = fração do caminho. */

export const subjects = [
  { id: "matematica", glyph: "÷", label: "Matemática" },
  { id: "portugues", glyph: "¶", label: "Português" },
  { id: "historia", glyph: "«", label: "História" },
  { id: "ciencias", glyph: "µ", label: "Ciências" },
  { id: "geografia", glyph: "°", label: "Geografia" },
  { id: "ingles", glyph: "æ", label: "Inglês" },
  { id: "outro", glyph: "…", label: "Outro" },
] as const;

export const ages = [
  { id: "4-6", glyph: "4", label: "4 a 6 anos", detail: "pré e infantil" },
  { id: "7-9", glyph: "7", label: "7 a 9 anos", detail: "fundamental I" },
  { id: "10-12", glyph: "10", label: "10 a 12 anos", detail: "fundamental II" },
  { id: "13-15", glyph: "13", label: "13 a 15 anos", detail: "ensino médio" },
  { id: "16-18", glyph: "16", label: "16 a 18 anos", detail: "pré-vestibular" },
] as const;

export const depths = [
  { id: "basico", glyph: "¼", label: "Básico", detail: "Fundamentos e conceitos essenciais" },
  { id: "intermediario", glyph: "½", label: "Intermediário", detail: "Aplicação e raciocínio" },
  { id: "avancado", glyph: "¾", label: "Avançado", detail: "Análise profunda e desafios" },
] as const;

export type SubjectId = (typeof subjects)[number]["id"];
export type AgeId = (typeof ages)[number]["id"];
export type DepthId = (typeof depths)[number]["id"];

export type TutorSetup = {
  subject?: SubjectId;
  age?: AgeId;
  depth?: DepthId;
};

export function getSubject(id?: SubjectId) {
  return subjects.find((subject) => subject.id === id);
}

export function getAge(id?: AgeId) {
  return ages.find((age) => age.id === id);
}

export function getDepth(id?: DepthId) {
  return depths.find((depth) => depth.id === id);
}
