"use client";

import type React from "react";
import { useEffect, useRef, useState } from "react";

import { Bubble, Glyph, Icon, Progress, type Tone } from "@studdo/ui";

import { TudMascot } from "../shared/TudMascot";
import { getSubject, type TutorSetup } from "./types";

export type TutorStudySessionProps = {
  setup: TutorSetup;
  onChangeSubject: () => void;
  onNotice?: (message: string) => void;
};

type Message = {
  id: number;
  role: "tutor" | "learner";
  text: string;
};

const focusRing =
  "focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-purple-pop";

const suggestions = ["Frações", "Geometria", "Equações", "Porcentagem"];

const mathKeys = [
  "7",
  "8",
  "9",
  "÷",
  "⌫",
  "4",
  "5",
  "6",
  "×",
  "(",
  "1",
  "2",
  "3",
  "−",
  ")",
  "0",
  ",",
  "=",
  "+",
  "/",
  "x",
  "y",
  "π",
  "^",
  "√",
] as const;

const operatorKeys = new Set(["÷", "×", "−", "+", "/", "=", "^", "√"]);

/* Os quatro degraus da trilha de XP. Lavanda no último em vez de roxo cheio:
   o roxo é a cor do anel de foco (design.md §2) e, chapado num selo, competia
   com ele. */
const xpTrail: Array<{ label: string; tone: Tone; rotation: string }> = [
  { label: "1", tone: "solar", rotation: "-rotate-3" },
  { label: "2", tone: "sky", rotation: "rotate-3" },
  { label: "3", tone: "coral", rotation: "-rotate-3" },
  { label: "4", tone: "lavender", rotation: "rotate-3" },
];

/** Teclado de matemática. Existia duas vezes no arquivo — uma dentro do
 *  `details` do celular, outra solta no desktop — e as duas cópias já tinham
 *  divergido em espaçamento. */
function MathKeypad({ onKey }: { onKey: (key: (typeof mathKeys)[number]) => void }) {
  return (
    <div aria-label="Teclado de matemática" className="grid grid-cols-5 gap-2">
      {mathKeys.map((key) => {
        const isDelete = key === "⌫";
        const isOperator = operatorKeys.has(key);
        return (
          <button
            aria-label={isDelete ? "Apagar último caractere" : `Inserir ${key}`}
            className={`min-h-11 rounded-lg border-[3px] border-ink px-1 text-base font-black shadow-sd-sm transition-[transform,box-shadow] hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none ${focusRing} ${
              isOperator ? "bg-lav-200" : isDelete ? "bg-coral" : "bg-white"
            }`}
            key={key}
            onClick={() => onKey(key)}
            type="button"
          >
            {key}
          </button>
        );
      })}
    </div>
  );
}

export function TutorStudySession({
  setup,
  onChangeSubject,
  onNotice,
}: TutorStudySessionProps): React.JSX.Element {
  const subject = getSubject(setup.subject);
  const subjectLabel = subject?.label ?? "seus estudos";
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "tutor",
      text: `Oi! Sobre ${subjectLabel}, o que quer estudar hoje?`,
    },
  ]);
  const [announcement, setAnnouncement] = useState("");
  const nextMessageId = useRef(2);
  const replyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const conversationEnd = useRef<HTMLDivElement>(null);

  useEffect(() => {
    conversationEnd.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [messages]);

  useEffect(
    () => () => {
      if (replyTimer.current) clearTimeout(replyTimer.current);
    },
    [],
  );

  const notify = (message: string) => {
    onNotice?.(message);
    setAnnouncement(message);
  };

  const appendKey = (key: (typeof mathKeys)[number]) => {
    if (key === "⌫") {
      setInput((current) => Array.from(current).slice(0, -1).join(""));
      return;
    }

    setInput((current) => `${current}${key}`);
  };

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;

    const learnerMessage: Message = {
      id: nextMessageId.current++,
      role: "learner",
      text,
    };
    setMessages((current) => [...current, learnerMessage]);
    setInput("");
    setAnnouncement("Sua mensagem foi enviada.");

    if (replyTimer.current) clearTimeout(replyTimer.current);
    replyTimer.current = setTimeout(() => {
      const tutorMessage: Message = {
        id: nextMessageId.current++,
        role: "tutor",
        text: "Boa pergunta. Qual parte você já entende e onde começa a dúvida?",
      };
      setMessages((current) => [...current, tutorMessage]);
      setAnnouncement(`Tud respondeu: ${tutorMessage.text}`);
      replyTimer.current = null;
    }, 450);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage();
  };

  const handleComposerKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  };

  const composerButton = `grid size-12 shrink-0 place-items-center rounded-xl border-[3px] border-ink shadow-sd-sm ${focusRing}`;

  return (
    <section aria-label="Sessão de estudos" className="bg-solar-cream text-ink">
      <div className="mx-auto flex min-h-[calc(100svh-136px)] w-full max-w-[1040px] flex-col overflow-hidden rounded-[1.75rem] border-[3px] border-ink bg-white shadow-sd-lg">
        <header className="border-b-[3px] border-ink bg-white px-4 py-4 sm:px-6">
          <div className="mx-auto flex max-w-[884px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex items-center justify-between gap-3 text-sm font-black">
                <span className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="grid size-7 rotate-[-3deg] place-items-center rounded-sm border-2 border-ink bg-solar text-xs shadow-sd-sm"
                  >
                    1
                  </span>
                  Nível 1
                </span>
                <span>40 XP</span>
              </div>
              <Progress label="40 de 100 pontos de experiência" value={40} />
            </div>

            <div className="flex items-center gap-3 sm:w-[280px]">
              <Glyph glyph="»" size="sm" tone="coral" />
              <div className="min-w-0 flex-1">
                <div className="mb-2 flex items-center justify-between text-xs font-black tracking-[0.06em]">
                  <span>Meta da sessão</span>
                  <span>3 / 6</span>
                </div>
                <Progress
                  label="3 de 6 etapas concluídas"
                  max={6}
                  segmentTones={["solar", "sky", "coral"]}
                  value={3}
                  variant="segments"
                />
              </div>
            </div>
          </div>
        </header>

        <div className="grid min-h-0 flex-1 md:grid-cols-[108px_minmax(0,736px)] md:justify-center">
          <aside
            aria-label="Recompensas da sessão"
            className="hidden border-r-[3px] border-ink bg-solar-soft px-4 py-6 md:flex md:flex-col md:items-center"
          >
            <p className="font-mono text-[10px] font-black tracking-[0.02em] [writing-mode:vertical-rl]">
              trilha de XP
            </p>
            <div aria-hidden="true" className="mt-4 flex flex-1 flex-col-reverse justify-center gap-2">
              {xpTrail.map((step) => (
                <Glyph
                  className={`${step.rotation} shadow-sd-sm`}
                  glyph={step.label}
                  key={step.label}
                  tone={step.tone}
                />
              ))}
            </div>
          </aside>

          <div className="flex min-h-0 min-w-0 flex-col px-3 py-4 sm:px-5 sm:py-5">
            <div className="flex min-h-12 flex-wrap items-center gap-2 rounded-xl border-[3px] border-ink bg-solar-soft px-3 py-2 shadow-sd-sm sm:px-4">
              <Glyph glyph={subject?.glyph ?? "…"} size="sm" tone="solar" />
              <strong className="mr-auto text-sm">{subjectLabel}</strong>
              <button
                className={`min-h-11 rounded-lg border-2 border-ink bg-white px-3 text-xs font-black transition-colors hover:bg-sky-pop ${focusRing}`}
                onClick={() => notify("Modo conversa selecionado.")}
                type="button"
              >
                • Conversa
              </button>
              <button
                className={`min-h-11 rounded-lg px-3 text-xs font-black underline decoration-2 underline-offset-4 hover:bg-white ${focusRing}`}
                onClick={onChangeSubject}
                type="button"
              >
                trocar
              </button>
            </div>

            {/* Lavanda-50, o mesmo fundo de conversa do hero da home. Era
                `#faf8ef`, um creme sem token que design.md §2 já cobrava — e
                creme não servia mesmo: o balão do tutor é branco, e branco
                sobre creme só aparece pela borda. */}
            <div
              aria-label="Conversa com o tutor"
              className="my-4 min-h-[220px] flex-1 overflow-y-auto overscroll-contain rounded-xl bg-lav-50 px-2 py-4 sm:px-4"
              role="log"
            >
              <div className="space-y-5">
                {messages.map((message) =>
                  message.role === "tutor" ? (
                    <div className="flex max-w-[620px] items-start gap-2 sm:gap-3" key={message.id}>
                      <TudMascot className="mt-1 w-12 shrink-0 sm:w-16" title="Tud, o tutor" />
                      <Bubble from="tutor">{message.text}</Bubble>
                    </div>
                  ) : (
                    <Bubble from="student" key={message.id}>
                      {message.text}
                    </Bubble>
                  ),
                )}
                <div ref={conversationEnd} />
              </div>
            </div>

            <div aria-label="Sugestões de assunto" className="mb-3 flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <button
                  className={`min-h-11 rounded-full border-[3px] border-ink bg-white px-4 text-sm font-black shadow-sd-sm transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-solar ${focusRing}`}
                  key={suggestion}
                  onClick={() => setInput(suggestion)}
                  type="button"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            {setup.subject === "matematica" ? (
              <>
                <details className="group mb-3 md:hidden">
                  <summary
                    className={`flex min-h-11 cursor-pointer list-none items-center justify-between rounded-xl border-[3px] border-ink bg-white px-4 text-sm font-black shadow-sd-sm marker:content-none ${focusRing}`}
                  >
                    Teclado de matemática
                    <span aria-hidden="true" className="transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="mt-3">
                    <MathKeypad onKey={appendKey} />
                  </div>
                </details>
                <div className="mb-4 hidden md:block">
                  <MathKeypad onKey={appendKey} />
                </div>
              </>
            ) : null}

            <form className="flex items-end gap-2" onSubmit={handleSubmit}>
              <button
                aria-label="Anexar arquivo"
                className={`${composerButton} bg-white hover:bg-solar-soft`}
                onClick={() => notify("O envio de anexos estará disponível em breve.")}
                type="button"
              >
                <Icon name="attach" size={20} />
              </button>
              <label className="min-w-0 flex-1" htmlFor="tutor-answer">
                <span className="sr-only">Sua resposta</span>
                <textarea
                  className={`block max-h-28 min-h-12 w-full resize-none rounded-xl border-[3px] border-ink bg-white px-4 py-3 text-base font-bold leading-5 outline-none placeholder:text-muted-ink/65 focus:bg-solar-cream ${focusRing}`}
                  id="tutor-answer"
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleComposerKeyDown}
                  placeholder="Digite sua resposta..."
                  rows={1}
                  value={input}
                />
              </label>
              <button
                aria-label="Gravar mensagem de voz"
                className={`${composerButton} bg-white hover:bg-sky-pop`}
                onClick={() => notify("A gravação de voz estará disponível em breve.")}
                type="button"
              >
                <Icon name="voice" size={20} />
              </button>
              <button
                aria-label="Enviar resposta"
                className={`${composerButton} bg-solar transition-[transform,box-shadow,opacity] hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none`}
                disabled={!input.trim()}
                type="submit"
              >
                <Icon name="send" size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>

      <p aria-live="polite" className="sr-only" role="status">
        {announcement}
      </p>
    </section>
  );
}
