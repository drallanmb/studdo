"use client";

import Link from "next/link";
import type React from "react";

import { Button, Glyph, type Tone } from "@studdo/ui";

import { TudMascot } from "../shared/TudMascot";
import {
  ages,
  depths,
  getAge,
  getDepth,
  getSubject,
  subjects,
  type AgeId,
  type DepthId,
  type SubjectId,
  type TutorSetup,
} from "./types";

export type TutorSetupWizardProps = {
  step: 1 | 2 | 3 | 4;
  setup: TutorSetup;
  onSelectSubject: (id: SubjectId) => void;
  onSelectAge: (id: AgeId) => void;
  onSelectDepth: (id: DepthId) => void;
  onBack: () => void;
  onStart: () => void;
  notice?: string;
  onNotice?: (message: string) => void;
};

const focusRing =
  "focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-purple-pop";

const progressColors = ["bg-solar", "bg-coral", "bg-purple-pop", "bg-solar"] as const;

const stepCopy = {
  1: {
    title: "qual matéria vamos estudar?",
    subtitle: "Toque na matéria pra continuar",
  },
  2: {
    title: "qual a idade do aluno?",
    subtitle: "Isso ajusta a linguagem e a profundidade do tutor",
  },
  3: {
    title: "qual nível de profundidade?",
    subtitle: "Você pode mudar isso a qualquer momento",
  },
  4: {
    title: "tudo certo, vamos começar!",
    subtitle: "Confira o resumo e adicione foto ou material se quiser",
  },
} as const;

type ChoiceButtonProps = {
  glyph: string;
  label: string;
  detail?: string;
  selected: boolean;
  selectedClassName: string;
  /** Tom do glifo quando o botão está escolhido. Fora da escolha ele é sempre
   *  mel: quadrado branco sobre botão branco perde o contorno. */
  selectedGlyphTone: Tone;
  onClick: () => void;
  className?: string;
};

function ChoiceButton({
  glyph,
  label,
  detail,
  selected,
  selectedClassName,
  selectedGlyphTone,
  onClick,
  className = "",
}: ChoiceButtonProps) {
  return (
    <button
      aria-pressed={selected}
      className={`tactile group min-h-[76px] min-w-0 rounded-xl p-2.5 text-center font-black ${focusRing} ${
        selected ? selectedClassName : "bg-white hover:bg-solar-soft"
      } ${className}`}
      onClick={onClick}
      type="button"
    >
      <Glyph
        className="mx-auto mb-1.5 transition-transform duration-150 group-hover:-rotate-6"
        glyph={glyph}
        size="sm"
        tone={selected ? selectedGlyphTone : "solar"}
      />
      <span className="block text-sm leading-tight">{label}</span>
      {detail ? (
        <span className="mt-1 block text-xs font-bold leading-tight opacity-75">{detail}</span>
      ) : null}
    </button>
  );
}

function SubjectStep({
  setup,
  onSelect,
}: {
  setup: TutorSetup;
  onSelect: (id: SubjectId) => void;
}) {
  return (
    <div
      aria-label="Escolha uma matéria"
      className="mx-auto grid w-full max-w-[512px] grid-cols-2 gap-2 min-[520px]:grid-cols-3 md:grid-cols-4"
      role="group"
    >
      {subjects.map((subject) => (
        <ChoiceButton
          glyph={subject.glyph}
          key={subject.id}
          label={subject.label}
          onClick={() => onSelect(subject.id)}
          selected={setup.subject === subject.id}
          selectedClassName="bg-solar"
          selectedGlyphTone="white"
        />
      ))}
    </div>
  );
}

function AgeStep({ setup, onSelect }: { setup: TutorSetup; onSelect: (id: AgeId) => void }) {
  return (
    <div
      aria-label="Escolha uma faixa etária"
      className="mx-auto grid w-full max-w-[620px] grid-cols-1 gap-3 min-[520px]:grid-cols-2 md:grid-cols-3"
      role="group"
    >
      {ages.map((age) => (
        <ChoiceButton
          className="min-h-[112px] px-4"
          detail={age.detail}
          glyph={age.glyph}
          key={age.id}
          label={age.label}
          onClick={() => onSelect(age.id)}
          selected={setup.age === age.id}
          selectedClassName="bg-sky-pop"
          selectedGlyphTone="white"
        />
      ))}
    </div>
  );
}

function DepthStep({ setup, onSelect }: { setup: TutorSetup; onSelect: (id: DepthId) => void }) {
  return (
    <div
      aria-label="Escolha o nível de profundidade"
      className="mx-auto grid w-full max-w-[650px] grid-cols-1 gap-3 md:grid-cols-3"
      role="group"
    >
      {depths.map((depth) => (
        <ChoiceButton
          className="min-h-[132px] px-4"
          detail={depth.detail}
          glyph={depth.glyph}
          key={depth.id}
          label={depth.label}
          onClick={() => onSelect(depth.id)}
          selected={setup.depth === depth.id}
          selectedClassName="bg-purple-pop text-white"
          selectedGlyphTone="lavender"
        />
      ))}
    </div>
  );
}

function ReviewStep({
  setup,
  onNotice,
  onStart,
}: {
  setup: TutorSetup;
  onNotice?: (message: string) => void;
  onStart: () => void;
}) {
  const subject = getSubject(setup.subject);
  const age = getAge(setup.age);
  const depth = getDepth(setup.depth);
  const complete = Boolean(subject && age && depth);
  const summary: Array<{ label: string; glyph: string; value: string; tone: Tone }> = [
    {
      label: "Matéria",
      glyph: subject?.glyph ?? "…",
      value: subject?.label ?? "Não escolhida",
      tone: "solar",
    },
    { label: "Idade", glyph: age?.glyph ?? "?", value: age?.label ?? "Não escolhida", tone: "sky" },
    {
      label: "Profundidade",
      glyph: depth?.glyph ?? "¼",
      value: depth?.label ?? "Não escolhida",
      tone: "lavender",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[650px]">
      <dl className="grid gap-3 md:grid-cols-3">
        {summary.map((item) => (
          <div
            className="rounded-2xl border-[3px] border-ink bg-solar-cream p-4 text-center shadow-sd-sm"
            key={item.label}
          >
            <Glyph className="mx-auto mb-3" glyph={item.glyph} tone={item.tone} />
            <dt className="text-[11px] font-black tracking-[0.02em] text-muted-ink">{item.label}</dt>
            <dd className="mt-1 text-sm font-black leading-tight">{item.value}</dd>
          </div>
        ))}
      </dl>

      <button
        className={`mt-5 flex min-h-14 w-full items-center gap-3 rounded-xl border-[3px] border-dashed border-ink bg-white px-4 text-left text-sm font-black transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-solar-soft ${focusRing}`}
        onClick={() => onNotice?.("Anexos entram na próxima etapa do protótipo.")}
        type="button"
      >
        <Glyph glyph="+" size="sm" tone="solar" />
        <span>
          Adicionar foto ou material
          <span className="mt-0.5 block text-xs font-bold text-muted-ink">
            Opcional · imagem, exercício ou apostila
          </span>
        </span>
      </button>

      {/* Sem focusRing aqui: o .sd-tactile do pacote já traz o mesmo anel roxo
          de 3px com offset 4. Repetir só criaria um segundo lugar pra divergir. */}
      <Button className="mt-5 w-full" disabled={!complete} onClick={onStart} size="lg">
        Começar a estudar <span aria-hidden="true">→</span>
      </Button>
    </div>
  );
}

export function TutorSetupWizard({
  step,
  setup,
  onSelectSubject,
  onSelectAge,
  onSelectDepth,
  onBack,
  onStart,
  notice,
  onNotice,
}: TutorSetupWizardProps): React.JSX.Element {
  const copy = stepCopy[step];

  return (
    <section aria-labelledby="tutor-setup-title" className="relative isolate mx-auto w-full max-w-[920px]">
      <div
        aria-hidden="true"
        className="checker pointer-events-none absolute -right-2 top-28 -z-10 hidden size-24 rotate-6 border-[3px] border-ink opacity-20 sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-5 bottom-16 -z-10 hidden size-20 rounded-full border-[3px] border-ink bg-purple-pop opacity-15 sm:block"
      />

      <div className="mb-5 hidden min-h-[72px] items-center gap-4 rounded-2xl border-[3px] border-ink bg-solar-soft px-5 py-3 shadow-sd-md md:flex">
        <Glyph className="shrink-0 -rotate-3 shadow-sd-sm" glyph="!" tone="coral" />
        <div className="min-w-0">
          <p className="text-[11px] font-black tracking-[0.02em] text-muted-ink">desafio do dia</p>
          <p className="truncate font-black">Revolução Industrial — História</p>
        </div>
        <span className="ml-auto shrink-0 rounded-full border-2 border-ink bg-white px-3 py-1 text-xs font-black">
          +50 XP
        </span>
        <button
          className={`tactile min-h-11 shrink-0 rounded-xl bg-solar px-5 text-sm font-black ${focusRing}`}
          onClick={() => onNotice?.("Desafio aceito! Você ganhou 50 XP nesta demonstração.")}
          type="button"
        >
          Aceitar
        </button>
      </div>

      <div className="mb-5 flex min-h-14 items-center gap-3 rounded-xl border-[3px] border-ink bg-solar-soft px-4 py-3 shadow-sd-md md:hidden">
        <span
          aria-hidden="true"
          className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-solar"
        >
          3
        </span>
        <p className="text-sm font-black leading-tight">3 sessões grátis para explorar o tutor</p>
      </div>

      <div className="mx-auto w-full max-w-[736px] rounded-[1.5rem] border-[3px] border-ink bg-white p-5 shadow-sd-lg sm:rounded-[2rem] sm:p-8">
        <div
          aria-label={`Etapa ${step} de 4`}
          aria-valuemax={4}
          aria-valuemin={1}
          aria-valuenow={step}
          className="grid h-4 grid-cols-4 gap-2"
          role="progressbar"
        >
          {progressColors.map((color, index) => (
            <span
              aria-hidden="true"
              className={`rounded-full border-2 border-ink transition-colors duration-150 ${index < step ? color : "bg-solar-cream"}`}
              key={color + index}
            />
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <button
            aria-label="Voltar para a etapa anterior"
            className={`grid size-11 place-items-center rounded-xl border-[3px] border-ink bg-white text-xl font-black shadow-sd-sm transition-[transform,box-shadow,opacity] duration-150 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:cursor-not-allowed disabled:opacity-30 disabled:shadow-none disabled:hover:translate-y-0 ${focusRing}`}
            disabled={step === 1}
            onClick={onBack}
            type="button"
          >
            <span aria-hidden="true">‹</span>
          </button>
          <span className="rounded-full border-2 border-ink bg-solar-cream px-3 py-1 text-[11px] font-black tracking-[0.02em]">
            Etapa {step} de 4
          </span>
          <Link
            aria-label="Sair do tutor e voltar ao início"
            className={`grid size-11 place-items-center rounded-xl border-[3px] border-ink bg-white text-2xl font-black shadow-sd-sm transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-coral ${focusRing}`}
            href="/"
          >
            <span aria-hidden="true">×</span>
          </Link>
        </div>

        <header className="mx-auto mb-7 mt-3 max-w-[580px] text-center sm:mb-8">
          <TudMascot className="mx-auto w-[76px] sm:w-[104px]" />
          <h1
            className="font-display mt-2 text-2xl leading-8 sm:text-[32px] sm:leading-10"
            id="tutor-setup-title"
          >
            {copy.title}
          </h1>
          <p className="mx-auto mt-2 max-w-[480px] text-sm font-bold leading-5 text-muted-ink">
            {copy.subtitle}
          </p>
        </header>

        {step === 1 ? <SubjectStep onSelect={onSelectSubject} setup={setup} /> : null}
        {step === 2 ? <AgeStep onSelect={onSelectAge} setup={setup} /> : null}
        {step === 3 ? <DepthStep onSelect={onSelectDepth} setup={setup} /> : null}
        {step === 4 ? <ReviewStep onNotice={onNotice} onStart={onStart} setup={setup} /> : null}
      </div>

      <p aria-live="polite" className="sr-only" role="status">
        {notice}
      </p>
    </section>
  );
}
