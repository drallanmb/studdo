import { TactileLink } from "../shared/TactileLink";

const tiles = [
  {
    label: "AULA RÁPIDA",
    className:
      "left-[-22px] top-10 -rotate-6 sm:left-[5%] sm:top-20 lg:left-[9%] lg:top-24",
    accent: "bg-white",
  },
  {
    label: "META DIÁRIA",
    className:
      "right-[-24px] top-12 rotate-6 sm:right-[4%] sm:top-24 lg:right-[10%] lg:top-28",
    accent: "bg-sky-pop",
  },
  {
    label: "NOVO PASSO",
    className:
      "bottom-9 left-[-28px] rotate-6 sm:bottom-20 sm:left-[7%] lg:bottom-28 lg:left-[12%]",
    accent: "bg-coral",
  },
  {
    label: "PROGRESSO",
    className:
      "bottom-12 right-[-30px] -rotate-6 sm:bottom-16 sm:right-[6%] lg:bottom-24 lg:right-[11%]",
    accent: "bg-purple-pop text-white",
  },
  {
    label: "PRATICAR",
    className:
      "hidden sm:block sm:left-[2%] sm:top-[42%] sm:-rotate-3 lg:left-[7%]",
    accent: "bg-solar-soft",
  },
  {
    label: "REVISAR",
    className:
      "hidden sm:block sm:right-[2%] sm:top-[43%] sm:rotate-3 lg:right-[7%]",
    accent: "bg-white",
  },
];

export function AppShowcase() {
  return (
    <section
      id="aplicativos"
      className="relative isolate flex min-h-[680px] w-full items-center overflow-hidden border-y-[3px] border-ink bg-solar px-6 py-32 sm:min-h-[820px] sm:px-10 sm:py-36"
      aria-labelledby="app-showcase-title"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20 [background-image:linear-gradient(#4a3220_1px,transparent_1px),linear-gradient(90deg,#4a3220_1px,transparent_1px)] [background-size:38px_38px]"
      />

      {tiles.map((tile) => (
        <div
          key={tile.label}
          aria-hidden="true"
          className={`absolute z-0 w-28 rounded-2xl border-[3px] border-ink p-2 shadow-[5px_5px_0_#4a3220] sm:w-36 sm:p-3 ${tile.accent} ${tile.className}`}
        >
          <div className="mb-2 grid aspect-square place-items-center rounded-xl border-[3px] border-ink bg-solar-cream sm:mb-3">
            <div className="relative h-12 w-12 sm:h-16 sm:w-16">
              <span className="absolute inset-x-0 bottom-0 h-7 rounded-t-full border-[3px] border-ink bg-solar sm:h-9" />
              <span className="absolute left-1 top-0 h-7 w-7 rounded-full border-[3px] border-ink bg-white sm:h-9 sm:w-9" />
              <span className="absolute right-0 top-3 h-5 w-5 rotate-12 border-[3px] border-ink bg-coral sm:h-6 sm:w-6" />
            </div>
          </div>
          <p className="m-0 text-center text-[10px] font-black tracking-[0.1em] sm:text-xs">
            {tile.label}
          </p>
        </div>
      ))}

      <div className="relative z-10 mx-auto w-full max-w-[720px] text-center">
        <p className="mb-4 text-xs font-black uppercase tracking-[0.24em] sm:text-sm">
          APRENDA ONDE ESTIVER
        </p>
        <h2
          id="app-showcase-title"
          className="font-display m-0 text-[clamp(2.8rem,7vw,4.5rem)] leading-[0.92] text-ink"
        >
          aprenda em qualquer intervalo
        </h2>
        <p className="mx-auto mb-0 mt-7 max-w-[620px] text-lg font-bold leading-relaxed text-ink sm:text-xl">
          No ônibus, no sofá ou entre duas reuniões — seu próximo passo cabe
          aqui.
        </p>

        <div className="mx-auto mt-9 flex max-w-[540px] flex-col gap-4 sm:flex-row sm:justify-center">
          <TactileLink
            href="#ios"
            tone="dark"
            className="w-full gap-3 py-4 sm:w-auto sm:min-w-60"
          >
            <span
              aria-hidden="true"
              className="h-4 w-4 rotate-45 rounded-sm border-2 border-white"
            />
            BAIXAR PARA IOS
          </TactileLink>
          <TactileLink
            href="#android"
            tone="dark"
            className="w-full gap-3 py-4 sm:w-auto sm:min-w-60"
          >
            <span
              aria-hidden="true"
              className="h-4 w-4 rounded-full border-2 border-white"
            />
            BAIXAR PARA ANDROID
          </TactileLink>
        </div>
      </div>
    </section>
  );
}
