"use client";

import { useState } from "react";
import { SunnyMascot } from "../shared/SunnyMascot";
import { TactileLink } from "../shared/TactileLink";

const courses = [
  { label: "Inglês", icon: "A" },
  { label: "Xadrez", icon: "♞" },
  { label: "Espanhol", icon: "Ñ" },
  { label: "Francês", icon: "Ç" },
  { label: "Música", icon: "♫" },
  { label: "Matemática", icon: "∑" },
] as const;

export function HeaderHero() {
  const [selectedCourse, setSelectedCourse] = useState<string>(courses[0].label);

  return (
    <header
      className="flex overflow-hidden border-b-[3px] border-ink bg-background min-[821px]:min-h-[900px]"
      id="inicio"
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <nav
          aria-label="Navegação principal"
          className="mx-auto flex w-full max-w-[1180px] items-center justify-between px-5 py-5 sm:px-8 sm:py-7"
        >
          <a
            className="group inline-flex items-center gap-2 rounded-md font-black text-2xl tracking-[-0.06em] text-ink sm:text-3xl"
            href="#inicio"
          >
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-full border-[3px] border-ink bg-solar text-base shadow-[3px_3px_0_#4a3220] transition-transform group-hover:-rotate-6"
            >
              ☀
            </span>
            SOLAR
          </a>

          <button
            aria-label="Idioma da página: Português do Brasil"
            className="tactile min-h-11 rounded-xl bg-white px-4 text-xs font-black uppercase tracking-[0.08em] text-ink sm:px-5 sm:text-sm"
            type="button"
          >
            <span className="sm:hidden">PT-BR</span>
            <span className="hidden sm:inline">Português</span>
          </button>
        </nav>

        <div className="mx-auto grid w-full max-w-[1100px] flex-1 items-center gap-10 px-5 py-10 sm:px-8 sm:py-14 min-[821px]:grid-cols-2 min-[821px]:gap-16 min-[821px]:py-10">
          <div className="order-2 min-[821px]:order-1">
            <div
              aria-label="Espaço reservado para ilustração do mascote Sunny"
              className="relative mx-auto grid min-h-[320px] max-w-[500px] place-items-center overflow-hidden rounded-[1.75rem] border-[3px] border-ink bg-white p-8 shadow-[9px_9px_0_#4a3220] sm:min-h-[430px]"
              role="img"
            >
              <span className="absolute left-5 top-5 size-7 border-l-[3px] border-t-[3px] border-ink" />
              <span className="absolute bottom-5 right-5 size-7 border-b-[3px] border-r-[3px] border-ink" />
              <span className="absolute -right-12 -top-10 size-36 rotate-12 border-[3px] border-ink bg-solar-soft" />
              <span className="absolute bottom-4 left-4 z-20 rotate-[-2deg] border-[3px] border-ink bg-white px-3 py-2 text-[10px] font-black uppercase tracking-[0.14em] shadow-[3px_3px_0_#4a3220] sm:text-xs">
                inserir imagem · mascote
              </span>
              <SunnyMascot className="relative z-10 w-full max-w-[340px]" />
            </div>
          </div>

          <div className="order-1 text-center min-[821px]:order-2 min-[821px]:text-left">
            <span className="mb-5 inline-block rotate-[-2deg] border-[3px] border-ink bg-solar px-4 py-2 text-xs font-black uppercase tracking-[0.12em] shadow-[4px_4px_0_#4a3220]">
              Aprenda no seu ritmo
            </span>
            <h1 className="font-display mx-auto max-w-[580px] text-[clamp(2.5rem,5vw,4.75rem)] leading-[0.94] text-ink min-[821px]:mx-0">
              Aprender pode ser o ponto alto do seu dia.
            </h1>
            <p className="mx-auto mt-7 max-w-[530px] text-lg font-bold leading-7 text-muted-ink sm:text-xl sm:leading-8 min-[821px]:mx-0">
              Lições curtas, metas claras e uma dose diária de coragem para continuar.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:mx-auto sm:max-w-md min-[821px]:mx-0">
              <TactileLink className="w-full" href="#comecar">
                Começar agora
              </TactileLink>
              <TactileLink className="w-full" href="#entrar" tone="white">
                Já tenho uma conta
              </TactileLink>
            </div>
          </div>
        </div>

        <div className="border-t-[3px] border-ink bg-white px-5 py-5 sm:px-8">
          <p aria-live="polite" className="sr-only">
            Curso selecionado: {selectedCourse}
          </p>
          <div
            aria-label="Escolha um curso"
            className="mx-auto flex w-full max-w-[1180px] gap-3 overflow-x-auto pb-2"
            role="group"
          >
            {courses.map((course) => {
              const isSelected = selectedCourse === course.label;

              return (
                <button
                  aria-pressed={isSelected}
                  className={`shrink-0 rounded-xl border-[3px] border-ink px-4 py-3 font-black text-ink shadow-[4px_4px_0_#4a3220] transition-[transform,box-shadow,background-color] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_#4a3220] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-purple-pop ${
                    isSelected ? "bg-solar" : "bg-background"
                  }`}
                  key={course.label}
                  onClick={() => setSelectedCourse(course.label)}
                  type="button"
                >
                  <span aria-hidden="true" className="mr-2 text-lg">
                    {course.icon}
                  </span>
                  {course.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
