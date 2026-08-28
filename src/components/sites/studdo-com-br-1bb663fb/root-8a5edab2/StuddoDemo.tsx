"use client";

import { useState, type KeyboardEvent } from "react";

const tabs = [
  {
    id: "tarefa",
    label: "Tarefa",
    description: "Organize a rotina sem perder o ritmo.",
  },
  {
    id: "tutor",
    label: "Tutor",
    description: "Tire dúvidas com pistas passo a passo.",
  },
  {
    id: "jogo",
    label: "Jogo",
    description: "Pratique com desafios rápidos e leves.",
  },
  {
    id: "familia",
    label: "Família",
    description: "Acompanhe conquistas de um jeito simples.",
  },
] as const;

type TabId = (typeof tabs)[number]["id"];

function ScreenArt({ active }: { active: TabId }) {
  if (active === "tutor") {
    return (
      <div className="grid h-full grid-rows-[auto_1fr_auto] gap-3 p-3 sm:p-5">
        <div className="flex items-center justify-between border-b-[3px] border-ink pb-3">
          <div>
            <p className="text-[9px] font-black tracking-[0.02em] text-muted-ink sm:text-xs">tutor Studdo</p>
            <p className="font-display text-base sm:text-xl">Vamos pensar juntos?</p>
          </div>
          <span className="grid h-9 w-9 place-items-center rounded-full border-[3px] border-ink bg-sky-pop text-sm font-black">?</span>
        </div>
        <div className="space-y-2 overflow-hidden text-[9px] font-bold sm:space-y-3 sm:text-sm">
          <div className="mr-[18%] rounded-2xl rounded-tl-sm border-[3px] border-ink bg-solar-soft p-2 sm:p-3">Qual parte da fração ainda parece difícil?</div>
          <div className="ml-[24%] rounded-2xl rounded-tr-sm border-[3px] border-ink bg-white p-2 sm:p-3">Como comparar denominadores diferentes?</div>
          <div className="mr-[10%] rounded-2xl rounded-tl-sm border-[3px] border-ink bg-sky-pop p-2 sm:p-3">Comece encontrando um múltiplo comum. Quer uma pista?</div>
        </div>
        <div className="flex items-center gap-2 rounded-xl border-[3px] border-ink bg-white p-2 text-[9px] font-bold text-muted-ink sm:text-xs">
          Escreva sua dúvida...
          <span className="ml-auto grid h-7 w-7 place-items-center rounded-lg border-2 border-ink bg-solar text-ink">→</span>
        </div>
      </div>
    );
  }

  if (active === "jogo") {
    return (
      <div className="grid h-full grid-cols-[1fr_32%] gap-3 p-3 sm:gap-5 sm:p-5">
        <div className="flex flex-col rounded-2xl border-[3px] border-ink bg-white p-3 shadow-[4px_4px_0_#4a3220] sm:p-5">
          <div className="flex items-center gap-2 text-[9px] font-black tracking-[0.02em] sm:text-xs">
            <span className="rounded-full border-2 border-ink bg-coral px-2 py-1 text-white">3/5</span>
            Desafio relâmpago
          </div>
          <p className="font-display my-auto py-2 text-base leading-tight sm:text-2xl">Qual planeta é conhecido como planeta vermelho?</p>
          <div className="grid grid-cols-2 gap-2 text-[9px] font-black sm:text-xs">
            {["Vênus", "Marte", "Júpiter", "Netuno"].map((answer, index) => (
              <div key={answer} className={`rounded-lg border-[3px] border-ink p-2 sm:p-3 ${index === 1 ? "bg-solar" : "bg-solar-cream"}`}>{answer}</div>
            ))}
          </div>
        </div>
        <div className="grid content-between rounded-2xl border-[3px] border-ink bg-purple-pop p-2 text-white sm:p-4">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full border-[3px] border-ink bg-solar text-xl text-ink sm:h-16 sm:w-16 sm:text-3xl">★</div>
          <div>
            <p className="font-display text-lg sm:text-3xl">840</p>
            <p className="text-[8px] font-black tracking-[0.02em] sm:text-xs">pontos hoje</p>
          </div>
          <div className="h-3 overflow-hidden rounded-full border-2 border-ink bg-white"><div className="h-full w-3/4 bg-solar" /></div>
        </div>
      </div>
    );
  }

  if (active === "familia") {
    return (
      <div className="grid h-full grid-rows-[auto_1fr] gap-3 p-3 sm:gap-5 sm:p-5">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[9px] font-black tracking-[0.02em] text-muted-ink sm:text-xs">resumo da semana</p>
            <p className="font-display text-lg sm:text-2xl">Cada passo conta</p>
          </div>
          <span className="rounded-lg border-[3px] border-ink bg-solar px-2 py-1 text-[8px] font-black sm:text-xs">7 DIAS</span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {[{ name: "Bia", value: "4 tarefas", width: "w-4/5", color: "bg-sky-pop" }, { name: "Leo", value: "3 tarefas", width: "w-3/5", color: "bg-coral" }].map((child) => (
            <div key={child.name} className="flex min-w-0 flex-col rounded-2xl border-[3px] border-ink bg-white p-3 shadow-[4px_4px_0_#4a3220] sm:p-4">
              <div className={`mb-2 grid h-10 w-10 place-items-center rounded-full border-[3px] border-ink ${child.color} font-black sm:h-14 sm:w-14`}>{child.name[0]}</div>
              <p className="font-display text-base sm:text-xl">{child.name}</p>
              <p className="text-[9px] font-bold sm:text-xs">{child.value}</p>
              <div className="mt-auto h-3 overflow-hidden rounded-full border-2 border-ink bg-solar-cream"><div className={`h-full ${child.width} bg-solar`} /></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid h-full grid-cols-[1fr_34%] gap-3 p-3 sm:gap-5 sm:p-5">
      <div className="flex flex-col rounded-2xl border-[3px] border-ink bg-white p-3 shadow-[4px_4px_0_#4a3220] sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-lg border-[3px] border-ink bg-sky-pop px-2 py-1 text-[8px] font-black sm:text-xs">MATEMÁTICA</span>
          <span className="text-[8px] font-black sm:text-xs">HOJE</span>
        </div>
        <p className="font-display my-auto text-lg leading-tight sm:text-2xl">Frações no dia a dia</p>
        <div className="space-y-2 text-[9px] font-bold sm:text-xs">
          <div className="flex justify-between"><span>Progresso</span><span>60%</span></div>
          <div className="h-4 overflow-hidden rounded-full border-[3px] border-ink bg-solar-cream"><div className="h-full w-3/5 bg-solar" /></div>
        </div>
      </div>
      <div className="grid content-between rounded-2xl border-[3px] border-ink bg-solar-soft p-3 sm:p-4">
        <p className="text-[8px] font-black tracking-[0.02em] sm:text-xs">próximos passos</p>
        {["Vídeo curto", "Exercício", "Revisão"].map((item, index) => (
          <div key={item} className="flex items-center gap-2 border-b-2 border-ink pb-2 text-[8px] font-bold last:border-0 sm:text-xs">
            <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 border-ink ${index === 0 ? "bg-solar" : "bg-white"}`}>{index + 1}</span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export function StuddoDemo() {
  const [active, setActive] = useState<TabId>("tarefa");

  function handleKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
    const next = (index + direction + tabs.length) % tabs.length;
    setActive(tabs[next].id);
    document.getElementById(`demo-tab-${tabs[next].id}`)?.focus();
  }

  return (
    <section id="demo" className="bg-solar-cream px-5 py-20 text-ink sm:px-8" aria-labelledby="demo-title">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-10 max-w-2xl">
          <span className="section-kicker">por dentro do Studdo</span>
          <h2 id="demo-title" className="font-display mt-4 text-4xl leading-none sm:text-5xl">uma rotina que dá vontade de continuar.</h2>
        </div>

        <div className="grid min-w-0 items-start gap-7 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-10">
          <div role="tablist" aria-label="Demonstração do produto" className="flex min-w-0 max-w-full gap-3 overflow-x-auto p-1 pb-3 lg:grid lg:overflow-visible">
            {tabs.map((tab, index) => {
              const selected = tab.id === active;
              return (
                <button
                  key={tab.id}
                  id={`demo-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="product-demo-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(tab.id)}
                  onKeyDown={(event) => handleKeys(event, index)}
                  className={`min-w-[245px] rounded-2xl border-[3px] border-ink p-4 text-left transition-[transform,box-shadow,background-color] lg:min-w-0 ${selected ? "-translate-x-1 -translate-y-1 bg-solar shadow-[6px_6px_0_#4a3220]" : "bg-white hover:bg-solar-soft"}`}
                >
                  <span className="font-display block text-xl">{tab.label}</span>
                  <span className="mt-1 block text-sm font-bold leading-snug">{tab.description}</span>
                </button>
              );
            })}
          </div>

          <div className="min-w-0 max-w-full rounded-[1.75rem] border-[3px] border-ink bg-solar p-3 shadow-[8px_8px_0_#4a3220] sm:p-5">
            <div className="mb-3 flex items-center gap-2 px-1 sm:mb-4">
              <span className="h-3 w-3 rounded-full border-2 border-ink bg-coral" />
              <span className="h-3 w-3 rounded-full border-2 border-ink bg-white" />
              <span className="h-3 w-3 rounded-full border-2 border-ink bg-sky-pop" />
              <span className="ml-auto rounded-md border-2 border-ink bg-white px-3 py-1 text-[9px] font-black tracking-wider">studdo.app</span>
            </div>
            <div
              id="product-demo-panel"
              role="tabpanel"
              aria-labelledby={`demo-tab-${active}`}
              data-image-slot="product-demo"
              className="h-[300px] overflow-hidden rounded-2xl border-[3px] border-ink bg-solar-cream sm:h-auto sm:aspect-[16/10] sm:min-h-[260px]"
            >
              <ScreenArt active={active} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
