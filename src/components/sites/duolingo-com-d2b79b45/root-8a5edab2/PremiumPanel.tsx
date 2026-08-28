import { ArtPlaceholder } from "../shared/ArtPlaceholder";
import { TactileLink } from "../shared/TactileLink";

export function PremiumPanel() {
  return (
    <section className="relative isolate min-h-[760px] overflow-hidden border-y-[3px] border-ink bg-[#15111f] px-6 py-24 text-white sm:py-32">
      <div aria-hidden="true" className="checker absolute -left-12 -top-12 h-52 w-52 rotate-12 opacity-90" />
      <div aria-hidden="true" className="absolute -bottom-12 -right-10 h-52 w-52 rotate-[-9deg] border-[3px] border-ink bg-purple-pop" />
      <div className="relative mx-auto grid min-h-[530px] max-w-[1100px] items-center gap-16 min-[760px]:grid-cols-2">
        <ArtPlaceholder
          accent="purple"
          className="min-h-[430px] bg-[#241a36] text-ink min-[760px]:rotate-[-2deg]"
          label="mockup do plano premium"
        />
        <div className="max-w-[560px]">
          <span className="inline-block rotate-[-1deg] border-[3px] border-white bg-solar px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-ink">
            Modo raio
          </span>
          <h2 className="font-display mt-8 text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] text-solar">
            foco extra, zero distração.
          </h2>
          <p className="mt-7 max-w-[500px] text-lg leading-relaxed text-[#efe7ff]">
            Sessões sem anúncios, revisão inteligente e energia ilimitada para manter o ritmo nos dias mais puxados.
          </p>
          <TactileLink className="mt-9" href="#modo-raio">
            Testar o modo raio
          </TactileLink>
        </div>
      </div>
    </section>
  );
}
