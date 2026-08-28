"use client";

import { useState } from "react";

const paths = [
  {
    age: "7–9",
    title: "curiosidade vira hábito.",
    text: "Perguntas simples, pistas visuais e pequenas vitórias.",
    tags: ["Leitura leve", "Missões curtas", "Muito incentivo"],
    face: "◕‿◕",
  },
  {
    age: "10–12",
    title: "entender antes de responder.",
    text: "O tutor conecta ideias e pede que a criança explique.",
    tags: ["Raciocínio", "Revisão esperta", "Progresso claro"],
    face: "•ᴗ•",
  },
  {
    age: "13+",
    title: "mais autonomia. menos decoreba.",
    text: "Desafios objetivos para estudar, testar e evoluir.",
    tags: ["Plano próprio", "Foco no ENEM", "Feedback direto"],
    face: "⌐■‿■",
  },
];

export function AgePaths() {
  const [active, setActive] = useState(1);
  const path = paths[active];

  return (
    <section className="border-y-[3px] border-ink bg-solar-soft px-5 py-20 sm:px-8" id="idades">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="section-kicker">Para cada fase</span>
          <h2 className="font-display mt-4 text-4xl leading-none sm:text-5xl">o mesmo cuidado. no ritmo certo.</h2>
        </div>
        <div className="mt-9 flex flex-wrap gap-3" role="tablist" aria-label="Faixas etárias">
          {paths.map((item, index) => (
            <button
              className={`rounded-xl border-[3px] border-ink px-6 py-3 font-black transition ${active === index ? "bg-ink text-solar shadow-[4px_4px_0_#6d4aff]" : "bg-white text-ink hover:bg-solar"}`}
              key={item.age}
              onClick={() => setActive(index)}
              role="tab"
              aria-selected={active === index}
              aria-controls="age-panel"
            >
              {item.age} anos
            </button>
          ))}
        </div>
        <div className="tactile mt-6 grid overflow-hidden rounded-3xl bg-white lg:grid-cols-[1fr_340px]" id="age-panel" role="tabpanel">
          <div className="p-7 sm:p-10 lg:p-14">
            <p className="font-black tracking-[0.02em] text-purple-pop">trilha {path.age}</p>
            <h3 className="font-display mt-4 text-4xl leading-tight">{path.title}</h3>
            <p className="mt-4 max-w-xl text-lg leading-8 text-muted-ink">{path.text}</p>
            <ul className="mt-7 flex flex-wrap gap-3" aria-label="Benefícios da trilha">
              {path.tags.map((tag) => (
                <li className="rounded-full border-2 border-ink bg-solar px-4 py-2 font-bold" key={tag}>✓ {tag}</li>
              ))}
            </ul>
          </div>
          <div className="grid min-h-64 place-items-center border-t-[3px] border-ink bg-sky-pop p-8 lg:border-l-[3px] lg:border-t-0" data-image-slot="age-path">
            <div className="relative grid h-44 w-44 place-items-center rounded-[42%] border-[3px] border-ink bg-solar text-4xl font-black shadow-[8px_8px_0_#4a3220]">
              {path.face}
              <span className="absolute -top-5 left-5 h-12 w-14 -rotate-12 rounded-t-full border-[3px] border-ink bg-purple-pop" aria-hidden="true" />
              <span className="absolute -top-5 right-5 h-12 w-14 rotate-12 rounded-t-full border-[3px] border-ink bg-purple-pop" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
