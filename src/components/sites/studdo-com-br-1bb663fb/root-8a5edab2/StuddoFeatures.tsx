const methods = [
  {
    glyph: "?",
    title: "perguntas que guiam",
    description:
      "Cada pergunta ajuda a criança a pensar, testar ideias e chegar à resposta.",
    color: "bg-solar",
  },
  {
    glyph: "↻",
    title: "revisão no tempo certo",
    description:
      "O conteúdo importante reaparece antes de cair no esquecimento.",
    color: "bg-sky-pop",
  },
  {
    glyph: "≋",
    title: "ritmo de cada criança",
    description:
      "A trilha se adapta aos avanços, às pausas e aos desafios de cada fase.",
    color: "bg-[#d8c9ff]",
  },
];

const benefits = [
  {
    glyph: "✓",
    title: "explicações diretas",
    description: "Respostas claras, com linguagem fácil de acompanhar.",
  },
  {
    glyph: "+",
    title: "prática que evolui",
    description: "Atividades que avançam junto com o aprendizado.",
  },
  {
    glyph: "★",
    title: "conquistas visíveis",
    description: "Pequenas vitórias mantêm a motivação em movimento.",
  },
  {
    glyph: "→",
    title: "próximo passo claro",
    description: "A criança sempre sabe o que pode fazer em seguida.",
  },
  {
    glyph: "◎",
    title: "foco no essencial",
    description: "Menos distração e mais atenção ao que importa.",
  },
  {
    glyph: "⌁",
    title: "progresso compartilhado",
    description: "Família e escola acompanham a jornada com facilidade.",
  },
];

export function StuddoFeatures() {
  return (
    <>
      <section
        aria-labelledby="metodo-title"
        className="bg-background px-6 py-24"
        id="metodo"
      >
        <div className="mx-auto max-w-[1080px]">
          <div className="max-w-2xl">
            <span className="section-kicker">aprender com sentido</span>
            <h2
              className="mt-4 font-display text-[32px] leading-[1.02] text-ink md:text-[42px]"
              id="metodo-title"
            >
              um método que acompanha cada descoberta.
            </h2>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {methods.map((method) => (
              <article
                className={`${method.color} rounded-2xl border-[3px] border-ink p-6 shadow-[7px_7px_0_#4a3220] transition-transform duration-200 hover:-translate-y-1`}
                key={method.title}
              >
                <span
                  aria-hidden="true"
                  className="grid size-11 place-items-center rounded-lg border-[3px] border-ink bg-white text-2xl font-black leading-none text-ink"
                >
                  {method.glyph}
                </span>
                <h3 className="mt-6 font-display text-2xl leading-tight text-ink">
                  {method.title}
                </h3>
                <p className="mt-3 line-clamp-2 leading-relaxed text-ink/75">
                  {method.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="recursos-title"
        className="border-y-[3px] border-ink bg-solar-soft px-6 py-24"
        id="recursos"
      >
        <div className="mx-auto max-w-[1080px]">
          <div className="max-w-2xl">
            <span className="section-kicker">recursos para avançar</span>
            <h2
              className="mt-4 font-display text-[32px] leading-[1.02] text-ink md:text-[42px]"
              id="recursos-title"
            >
              tudo o que importa, sem complicar.
            </h2>
          </div>

          <ul className="mt-12 grid list-none gap-5 p-0 md:grid-cols-3">
            {benefits.map((benefit, index) => (
              <li
                className={`rounded-2xl border-[3px] border-ink p-5 shadow-[5px_5px_0_#4a3220] ${
                  index % 2 === 0 ? "bg-white" : "bg-background"
                }`}
                key={benefit.title}
              >
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="grid size-11 shrink-0 place-items-center rounded-lg border-[3px] border-ink bg-solar text-xl font-black leading-none text-ink"
                  >
                    {benefit.glyph}
                  </span>
                  <div>
                    <h3 className="font-display text-lg leading-tight text-ink">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-ink">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
