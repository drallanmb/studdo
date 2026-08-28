import { TudAvatar } from "../shared/TudAvatar";
import { Wordmark } from "../shared/Wordmark";

const navItems = [
  { href: "#metodo", label: "Como funciona" },
  { href: "#demo", label: "Conheça o tutor" },
  { href: "#familias", label: "Para famílias" },
  { href: "#faq", label: "Dúvidas" },
];

const benefits = ["Tutor disponível 24h", "Explica sem entregar", "Família acompanha"];

export function StuddoHero() {
  return (
    <section className="relative isolate overflow-hidden border-b-[3px] border-ink bg-[linear-gradient(135deg,#fffcf4_0%,#fdeec2_48%,#f1edff_100%)] text-ink" id="topo">
      <div aria-hidden="true" className="absolute -right-20 top-24 size-64 rotate-12 rounded-[2rem] border-[3px] border-ink bg-solar opacity-55" />

      <header className="relative z-30 mx-auto flex h-[72px] w-full max-w-[1180px] items-center justify-between px-5 sm:px-8">
        <a aria-label="Studdo — página inicial" className="inline-flex items-center rounded-md" href="#topo">
          <Wordmark className="text-[1.8rem]" />
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 min-[760px]:flex">
          {navItems.map((item) => (
            <a className="rounded-md text-sm font-black transition-transform hover:-translate-y-0.5" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
          <a className="tactile rounded-xl bg-solar px-5 py-2.5 text-sm font-black" href="#demo">
            Experimentar
          </a>
        </nav>

        <details className="group relative min-[760px]:hidden">
          <summary className="tactile cursor-pointer list-none rounded-xl bg-white px-4 py-2 text-sm font-black marker:content-none focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-purple-pop">
            Menu <span aria-hidden="true" className="inline-block transition-transform group-open:rotate-45">+</span>
          </summary>
          <nav aria-label="Navegação móvel" className="absolute right-0 top-[calc(100%+0.75rem)] flex w-56 flex-col gap-1 rounded-2xl border-[3px] border-ink bg-white p-3 shadow-[6px_6px_0_#4a3220]">
            {navItems.map((item) => (
              <a className="rounded-lg px-3 py-2.5 text-sm font-black hover:bg-solar-soft" href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </details>
      </header>

      <div className="relative z-10 mx-auto grid w-full max-w-[1180px] items-center gap-12 px-5 pb-16 pt-9 sm:px-8 sm:pb-20 sm:pt-14 min-[900px]:grid-cols-[1fr_500px] min-[900px]:gap-16 min-[900px]:pb-24">
        <div className="max-w-[620px]">
          <p className="section-eyebrow mb-5 rotate-[-1deg]">
            estudo com conversa de verdade
          </p>
          <h1 className="font-display text-[2.5rem] leading-[0.98] sm:text-[3.5rem] lg:text-[4rem]">
            um tutor que ensina seu filho a <span className="relative inline-block bg-solar px-2">pensar.</span>
          </h1>
          <p className="mt-6 max-w-[570px] text-lg font-bold leading-7 text-muted-ink">
            A Studdo transforma cada dúvida em uma conversa guiada, no ritmo de quem está aprendendo.
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2" aria-label="Benefícios principais">
            {benefits.map((benefit) => (
              <li className="flex items-center gap-2 text-sm font-black" key={benefit}>
                <span aria-hidden="true" className="grid size-5 place-items-center rounded-full border-2 border-ink bg-solar text-[10px]">✓</span>
                {benefit}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a className="tactile inline-flex min-h-12 items-center justify-center rounded-xl bg-solar px-6 py-3 text-center text-sm font-black uppercase tracking-[0.06em]" href="#demo">
              Conhecer o tutor
            </a>
            <a className="tactile inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-6 py-3 text-center text-sm font-black uppercase tracking-[0.06em]" href="#familias">
              Sou responsável
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[500px]" data-image-slot="hero-product">
          <div className="relative rounded-[1.75rem] border-[3px] border-ink bg-white p-4 shadow-[8px_8px_0_#4a3220] sm:p-5">
            <div className="mb-4 flex items-center justify-between border-b-[3px] border-ink pb-3">
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="size-3 rounded-full border-2 border-ink bg-coral" />
                <span aria-hidden="true" className="size-3 rounded-full border-2 border-ink bg-solar" />
                <span aria-hidden="true" className="size-3 rounded-full border-2 border-ink bg-sky-pop" />
              </div>
              <span className="text-xs font-black tracking-[0.02em]">Tutor Studdo</span>
            </div>

            <div className="min-h-[390px] rounded-2xl bg-[#f7f4ff] p-4 sm:p-5">
              <div className="flex items-start gap-3">
                {/* Sem flutuar: o selo é avatar de uma fala, ancorado ao balão
                    ao lado. Um avatar que sobe e desce descola da mensagem e
                    parece defeito de alinhamento, não vida. */}
                <TudAvatar className="size-16 shrink-0 sm:size-20" />
                <p className="rounded-2xl rounded-tl-none border-[3px] border-ink bg-white p-3 text-sm font-bold shadow-[4px_4px_0_#4a3220]">
                  Antes de calcular: o que uma fração representa para você?
                </p>
              </div>

              <p className="ml-auto mt-5 max-w-[76%] rounded-2xl rounded-tr-none border-[3px] border-ink bg-sky-pop p-3 text-sm font-bold shadow-[4px_4px_0_#4a3220]">
                Uma parte de alguma coisa inteira.
              </p>

              <div className="mt-5 rounded-2xl border-[3px] border-ink bg-solar-soft p-4 shadow-[4px_4px_0_#4a3220]">
                <p className="text-sm font-black">Isso! Agora imagine 8 fatias de pizza...</p>
                <div aria-hidden="true" className="mt-3 flex gap-2">
                  {[0, 1, 2, 3].map((item) => (
                    <span className={`size-8 rotate-3 border-[3px] border-ink ${item < 3 ? "bg-solar" : "bg-white"}`} key={item} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
