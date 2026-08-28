import { SunnyMascot } from "../shared/SunnyMascot";
import { TactileLink } from "../shared/TactileLink";

export function FinalCta() {
  return (
    <section className="relative isolate grid min-h-[650px] place-items-center overflow-hidden border-t-[3px] border-ink bg-white px-6 py-24 text-center">
      <div aria-hidden="true" className="absolute left-[6%] top-24 h-16 w-16 rotate-[-10deg] border-[3px] border-ink bg-coral shadow-[4px_4px_0_#4a3220]" />
      <div aria-hidden="true" className="absolute right-[8%] top-32 h-20 w-20 rotate-12 rounded-full border-[3px] border-ink bg-sky-pop shadow-[4px_4px_0_#4a3220]" />
      <div aria-hidden="true" className="absolute bottom-[-150px] left-[-5%] h-[310px] w-[110%] rounded-[50%_50%_0_0] border-t-[3px] border-ink bg-solar" />
      <div className="relative z-10 flex max-w-[820px] flex-col items-center">
        <SunnyMascot className="mb-4 h-36 w-36" compact />
        <h2 className="font-display text-[clamp(3rem,6vw,5.25rem)] leading-[0.92]">
          acenda sua próxima conquista.
        </h2>
        <p className="mt-6 max-w-[590px] text-lg leading-relaxed text-muted-ink">
          Escolha uma habilidade, reserve cinco minutos e deixe o resto acontecer um passo de cada vez.
        </p>
        <TactileLink className="mt-8 min-w-56" href="#comecar">
          Começar agora
        </TactileLink>
      </div>
    </section>
  );
}
