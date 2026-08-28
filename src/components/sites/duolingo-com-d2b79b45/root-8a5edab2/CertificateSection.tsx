import { ArtPlaceholder } from "../shared/ArtPlaceholder";
import { TactileLink } from "../shared/TactileLink";

export function CertificateSection() {
  return (
    <section className="bg-background px-6 py-24">
      <div className="mx-auto grid max-w-[1080px] items-center gap-12 min-[820px]:grid-cols-2 min-[820px]:gap-20">
        <div>
          <span className="inline-block border-[3px] border-ink bg-solar px-4 py-2 text-xs font-black uppercase tracking-[0.16em]">
            PROVA SOLAR
          </span>
          <h2 className="mt-7 font-display text-[clamp(2.8rem,5vw,4rem)] leading-[0.94]">
            mostre o que você já sabe.
          </h2>
          <p className="mt-6 max-w-[530px] text-[19px] leading-[1.55] text-muted-ink">
            Uma avaliação curta, acessível e feita para transformar seu progresso em um resultado simples de compartilhar.
          </p>
          <TactileLink className="mt-8" href="#certificacao">
            CONHECER A CERTIFICAÇÃO
          </TactileLink>
        </div>
        <ArtPlaceholder
          accent="blue"
          className="min-h-[390px] min-[820px]:rotate-[1.5deg]"
          label="ilustração da certificação"
        />
      </div>
    </section>
  );
}
