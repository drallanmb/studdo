import { ArtPlaceholder } from "../shared/ArtPlaceholder";

const learningSections = [
  {
    eyebrow: "prática que cabe",
    title: "leve. vibrante. eficiente.",
    body: "Uma lição rápida encontra espaço até nos dias mais corridos. Atividades diretas, energia visual e metas possíveis ajudam você a praticar um pouco agora — e a construir confiança sem transformar o aprendizado em mais uma obrigação.",
    imageLabel: "lição curta em uma rotina cheia",
    accent: "yellow" as const,
    decoration: "left-3 top-8 h-10 w-10 rounded-full bg-coral",
  },
  {
    eyebrow: "aprendizado consistente",
    title: "feito com método",
    body: "Cada etapa combina avanço, repetição inteligente e retorno útil sobre suas respostas. O conteúdo reaparece no momento certo, reforçando o que importa e mostrando com clareza onde vale dedicar mais atenção.",
    imageLabel: "caminho de progresso e feedback",
    accent: "blue" as const,
    decoration: "right-4 top-5 h-12 w-12 rotate-12 bg-purple-pop",
  },
  {
    eyebrow: "motivação diária",
    title: "vontade de voltar",
    body: "Sequências, pequenas conquistas e lembretes do Sunny dão ritmo à jornada. Em vez de esperar por uma grande virada, você celebra o próximo passo e mantém a curiosidade acesa dia após dia.",
    imageLabel: "Sunny celebrando uma sequência",
    accent: "coral" as const,
    decoration: "bottom-5 left-2 h-6 w-20 -rotate-6 bg-sky-pop",
  },
  {
    eyebrow: "jornada personalizada",
    title: "no seu próprio ritmo",
    body: "Os caminhos se ajustam ao que você já domina e ao desafio que procura. Dá para revisar com calma, acelerar quando estiver confiante e seguir uma experiência que respeita seu momento sem perder o impulso.",
    imageLabel: "trilhas de estudo adaptáveis",
    accent: "purple" as const,
    decoration: "bottom-6 right-3 h-11 w-11 rotate-45 bg-solar",
  },
];

export function LearningSections() {
  return (
    <section
      aria-label="Como funciona o aprendizado"
      className="bg-background py-24"
      id="comecar"
    >
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
        <div className="space-y-[72px] lg:space-y-0">
          {learningSections.map((item, index) => (
            <article
              className={`flex flex-col gap-8 lg:min-h-[500px] lg:items-center lg:justify-between lg:gap-20 ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              }`}
              key={item.title}
            >
              <div className="flex-1 lg:max-w-[520px]">
                <p className="mb-5 inline-block border-[3px] border-ink bg-solar px-3 py-1 font-mono text-xs font-black uppercase tracking-[0.14em] text-ink shadow-[3px_3px_0_#4a3220]">
                  {item.eyebrow}
                </p>
                <h2 className="font-display text-[clamp(2.2rem,4vw,4rem)] leading-[0.95] lowercase text-ink">
                  {item.title}
                </h2>
                <p className="mt-6 max-w-[520px] text-[19px] leading-[1.55] text-muted-ink">
                  {item.body}
                </p>
              </div>

              <div
                className={`group/visual relative w-full shrink-0 transition-transform duration-180 ease-out focus-within:outline focus-within:outline-3 focus-within:outline-offset-8 focus-within:outline-ink lg:w-[430px] ${
                  index % 2 === 0
                    ? "rotate-[-1.2deg] hover:translate-y-[-6px] hover:rotate-0"
                    : "rotate-[1.2deg] hover:translate-y-[-6px] hover:rotate-0"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute z-20 border-[3px] border-ink shadow-[3px_3px_0_#4a3220] transition-transform duration-180 group-hover/visual:scale-110 ${item.decoration}`}
                />
                <ArtPlaceholder
                  accent={item.accent}
                  className="h-[330px] w-full"
                  label={item.imageLabel}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
