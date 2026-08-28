const gratis = [
  "Tutor socrático para 1 aluno",
  "Método que ensina a pensar, não a copiar",
  "Painel dos pais com o básico",
  "Sem instalar · comece em 5 minutos",
];

const familia = [
  "Acesso ilimitado ao tutor socrático",
  "Painel dos pais em tempo real",
  "Relatórios de estudo por matéria",
  "Até 4 filhos na mesma conta",
  "Resumo semanal do que cada filho estudou",
  "Sem anúncios · dados protegidos (LGPD)",
];

function Item({ children }: { children: string }) {
  return (
    <li className="flex items-start gap-3 text-[15px] font-bold leading-snug">
      <span
        aria-hidden="true"
        className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2 border-ink bg-white text-[10px] font-black"
      >
        ✓
      </span>
      {children}
    </li>
  );
}

export function StuddoPlanos() {
  return (
    <section
      aria-labelledby="planos-title"
      className="border-y-[3px] border-ink bg-background px-5 py-20 sm:px-8"
      id="planos"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="section-kicker">Planos</span>
          <h2
            className="font-display mt-4 text-4xl leading-none sm:text-5xl"
            id="planos-title"
          >
            Comece grátis. Acompanhe de perto quando fizer sentido.
          </h2>
          <p className="mt-5 text-lg font-bold leading-8 text-muted-ink">
            O tutor que faz a próxima pergunta em vez de dar a resposta pronta continua
            gratuito. Quem quer acompanhar o estudo dos filhos de perto tem o plano Família.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-7 lg:grid-cols-2">
          <article className="tactile flex h-full flex-col rounded-3xl bg-white p-7 sm:p-9">
            <p className="font-display text-3xl">Grátis</p>
            <p className="mt-2 font-bold leading-snug text-muted-ink">
              Para experimentar sem compromisso.
            </p>

            <p className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-5xl leading-none">R$ 0</span>
              <span className="text-sm font-black uppercase tracking-[0.1em] text-muted-ink">
                /sempre
              </span>
            </p>

            <ul className="mt-7 flex flex-col gap-3">
              {gratis.map((item) => (
                <Item key={item}>{item}</Item>
              ))}
            </ul>

            <a
              className="tactile mt-auto inline-flex min-h-12 items-center justify-center rounded-xl bg-solar px-6 py-3 text-center text-sm font-black uppercase tracking-[0.06em]"
              href="/tutor"
            >
              Testar tutor grátis
            </a>
          </article>

          <article className="tactile relative flex h-full flex-col rounded-3xl bg-solar p-7 sm:p-9">
            <span className="absolute -top-4 left-7 inline-flex items-center rounded-full border-2 border-ink bg-ink px-3 py-1 text-xs font-black uppercase tracking-[0.12em] text-white shadow-[3px_3px_0_#4a3220]">
              Família
            </span>

            <p className="font-display text-3xl">Studdo Família</p>
            <p className="mt-2 font-bold leading-snug">
              Para acompanhar de perto quem você mais quer ver aprender.
            </p>

            <p className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-5xl leading-none">R$ 29,90</span>
              <span className="text-sm font-black uppercase tracking-[0.1em]">/mês</span>
            </p>
            <p className="mt-2 text-sm font-bold">
              Menos que uma hora de reforço particular por mês.
            </p>

            <ul className="mt-7 flex flex-col gap-3">
              {familia.map((item) => (
                <Item key={item}>{item}</Item>
              ))}
            </ul>

            <p className="mt-7 rounded-2xl border-[3px] border-ink bg-white p-4 text-sm font-bold leading-relaxed">
              O plano Família ainda vai abrir. Deixe seu e-mail que a gente avisa — sem pedir
              cartão agora.
            </p>

            <a
              className="tactile mt-5 inline-flex min-h-12 items-center justify-center rounded-xl bg-ink px-6 py-3 text-center text-sm font-black uppercase tracking-[0.06em] text-white"
              href="mailto:carlostrindade@me.com?subject=Quero%20o%20plano%20Fam%C3%ADlia"
            >
              Quero o plano Família
            </a>
          </article>
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-lg font-bold leading-8 text-muted-ink">
          O Studdo é feito para exercitar o raciocínio: em vez da resposta pronta, o tutor faz a
          próxima pergunta.{" "}
          <a className="underline decoration-[3px] underline-offset-4" href="#metodo">
            Ver como o método socrático funciona →
          </a>
        </p>
      </div>
    </section>
  );
}
