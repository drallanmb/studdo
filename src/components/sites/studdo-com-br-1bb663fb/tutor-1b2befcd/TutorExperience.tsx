"use client";

import { useEffect, useRef, useState } from "react";

import { Button, Icon } from "@studdo/ui";

import { TutorHeader } from "./TutorHeader";
import { TutorSetupWizard } from "./TutorSetupWizard";
import { TutorStudySession } from "./TutorStudySession";
import type { AgeId, DepthId, SubjectId, TutorSetup } from "./types";

type WizardStep = 1 | 2 | 3 | 4;

export function TutorExperience() {
  const [step, setStep] = useState<WizardStep>(1);
  const [setup, setSetup] = useState<TutorSetup>({});
  const [sessionActive, setSessionActive] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerChanged, setTimerChanged] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [notice, setNotice] = useState("");
  const firstRatingRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!timerRunning) return;

    const interval = window.setInterval(() => {
      setTimerSeconds((current) => {
        if (current <= 1) {
          setTimerRunning(false);
          setNotice("Pausa concluída. Respire um pouco antes de continuar.");
          return 0;
        }
        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [timerRunning]);

  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(""), 4200);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  useEffect(() => {
    if (feedbackOpen) firstRatingRef.current?.focus();
  }, [feedbackOpen]);

  function selectSubject(subject: SubjectId) {
    setSetup((current) => ({ ...current, subject }));
    setStep(2);
  }

  function selectAge(age: AgeId) {
    setSetup((current) => ({ ...current, age }));
    setStep(3);
  }

  function selectDepth(depth: DepthId) {
    setSetup((current) => ({ ...current, depth }));
    setStep(4);
  }

  function goBack() {
    setStep((current) => Math.max(1, current - 1) as WizardStep);
  }

  function startSession() {
    if (!setup.subject || !setup.age || !setup.depth) {
      setNotice("Escolha matéria, idade e profundidade antes de começar.");
      return;
    }
    setSessionActive(true);
    setNotice("Sessão preparada. Vamos pensar juntos!");
  }

  function finishSession() {
    setSessionActive(false);
    setStep(4);
    setNotice("Sessão encerrada e resumo preservado neste protótipo.");
  }

  function changeSubject() {
    setSessionActive(false);
    setSetup((current) => ({ ...current, subject: undefined }));
    setStep(1);
    setNotice("Escolha uma nova matéria.");
  }

  function toggleTimer() {
    if (timerSeconds === 0) setTimerSeconds(25 * 60);
    setTimerChanged(true);
    setTimerRunning((current) => !current);
  }

  function resetTimer() {
    setTimerRunning(false);
    setTimerSeconds(25 * 60);
    setTimerChanged(false);
    setNotice("Timer reiniciado em 25 minutos.");
  }

  function submitFeedback() {
    if (!rating) return;
    setFeedbackOpen(false);
    setRating(0);
    setComment("");
    setNotice("Obrigado! Seu feedback foi registrado nesta demonstração.");
  }

  return (
    <div className="relative min-h-[100dvh] overflow-x-hidden bg-solar-cream text-ink">
      <a
        className="tactile fixed left-4 top-4 z-[80] -translate-y-28 rounded-lg bg-white px-4 py-3 font-black focus:translate-y-0"
        href="#conteudo-tutor"
      >
        Pular para o tutor
      </a>

      <TutorHeader
        onFinishSession={finishSession}
        onOpenFeedback={() => setFeedbackOpen(true)}
        onResetTimer={resetTimer}
        onToggleTimer={toggleTimer}
        sessionActive={sessionActive}
        timerChanged={timerChanged}
        timerRunning={timerRunning}
        timerSeconds={timerSeconds}
      />

      <main id="conteudo-tutor" className="relative mx-auto w-full max-w-[1180px] px-4 py-7 sm:px-8 sm:py-10">
        <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-28 size-52 rotate-12 rounded-[2rem] border-[3px] border-ink bg-sky-pop opacity-25" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-72 size-40 -rotate-12 rounded-full border-[3px] border-ink bg-coral opacity-20" />

        {sessionActive ? (
          <TutorStudySession onChangeSubject={changeSubject} onNotice={setNotice} setup={setup} />
        ) : (
          <TutorSetupWizard
            notice={notice}
            onBack={goBack}
            onNotice={setNotice}
            onSelectAge={selectAge}
            onSelectDepth={selectDepth}
            onSelectSubject={selectSubject}
            onStart={startSession}
            setup={setup}
            step={step}
          />
        )}
      </main>

      {notice ? (
        <div
          aria-live="polite"
          className="tactile fixed bottom-5 left-1/2 z-[70] flex w-[min(calc(100%-2rem),520px)] -translate-x-1/2 items-start justify-between gap-4 rounded-xl bg-ink px-4 py-3 text-sm font-bold text-white"
          role="status"
        >
          <span>{notice}</span>
          <button
            aria-label="Fechar aviso"
            className="mt-0.5 shrink-0 text-solar focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-purple-pop"
            onClick={() => setNotice("")}
            type="button"
          >
            <Icon name="close" />
          </button>
        </div>
      ) : null}

      {feedbackOpen ? (
        <div className="fixed inset-0 z-[90] grid place-items-center bg-ink/55 p-4" onMouseDown={(event) => {
          if (event.currentTarget === event.target) setFeedbackOpen(false);
        }}>
          <dialog
            aria-labelledby="feedback-title"
            aria-modal="true"
            className="tactile relative m-0 w-full max-w-md rounded-3xl bg-white p-6 text-ink sm:p-8"
            open
          >
            <button
              aria-label="Fechar feedback"
              className="tactile absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-solar font-black"
              onClick={() => setFeedbackOpen(false)}
              type="button"
            >
              <Icon name="close" />
            </button>
            <p className="section-kicker">Feedback rápido</p>
            <h2 className="font-display mt-5 pr-10 text-3xl leading-none" id="feedback-title">como está sendo estudar por aqui?</h2>
            <div aria-label="Nota da experiência" className="mt-6 flex justify-between gap-2" role="group">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  aria-label={`${value} de 5`}
                  aria-pressed={rating === value}
                  className={`grid size-12 place-items-center rounded-xl border-[3px] border-ink text-xl transition-transform focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-purple-pop active:translate-y-1 ${rating === value ? "bg-solar shadow-sd-sm" : "bg-solar-cream hover:-translate-y-1"}`}
                  key={value}
                  onClick={() => setRating(value)}
                  ref={value === 1 ? firstRatingRef : undefined}
                  type="button"
                >
                  {/* O número, e não ● ◆ ★: os três caíam fora da Baloo 2 e
                      entravam na fileira com outro traço, e a ordem entre eles
                      só se lê depois de pensar. O dígito é a própria nota. */}
                  {value}
                </button>
              ))}
            </div>
            <label className="mt-6 block text-sm font-black" htmlFor="feedback-comment">Quer contar mais?</label>
            <textarea
              className="mt-2 min-h-28 w-full resize-y rounded-xl border-[3px] border-ink bg-solar-cream p-3 font-bold outline-none focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-purple-pop"
              id="feedback-comment"
              onChange={(event) => setComment(event.target.value)}
              placeholder="Comentário opcional..."
              value={comment}
            />
            <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              {/* Era um botão sem contorno nem sombra — o sistema não tem
                  botão fantasma (design.md §7): secundário é branco, com a
                  mesma anatomia do primário. */}
              <Button onClick={() => setFeedbackOpen(false)} variant="secondary">
                Agora não
              </Button>
              <Button disabled={!rating} onClick={submitFeedback}>
                Enviar
              </Button>
            </div>
          </dialog>
        </div>
      ) : null}
    </div>
  );
}
