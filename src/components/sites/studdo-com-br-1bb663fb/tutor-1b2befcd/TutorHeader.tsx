"use client";

import Link from "next/link";
import type React from "react";
import { useEffect, useRef, useState } from "react";

import { Wordmark } from "../shared/Wordmark";

import { Icon } from "@studdo/ui";

export type TutorHeaderProps = {
  timerSeconds: number;
  timerRunning: boolean;
  timerChanged: boolean;
  sessionActive: boolean;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onFinishSession: () => void;
  onOpenFeedback: () => void;
};

const menuLinks = [
  { href: "/", label: "Início" },
  { href: "/#demo", label: "Como usar" },
  { href: "/#faq", label: "Dúvidas" },
] as const;

/* Offset de 4px, igual ao foco global do globals.css e ao do pacote. O tutor
   tinha três valores diferentes (4, 3 e 2) e o anel mudava de espessura
   aparente conforme o botão — design.md §8. */
const focusRing =
  "focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-purple-pop";

/* Um breakpoint arbitrário no lugar de seis. Abaixo de 520px a barra guarda só
   o essencial — timer e foco — e joga reiniciar e feedback para dentro do menu;
   acima, os dois voltam como ícone. Os rótulos entram depois, conforme sobra
   largura, em 760 / 900 / 1120: os valores de design.md §6.

   Escrito como `hidden` + `min-`, e não como `max-[519px]:hidden`: na borda
   exata o max-width falha quando a largura do viewport cai fracionária, e o
   botão reaparecia em 519px. Mobile-first não tem essa borda. */
const compact = "hidden min-[520px]:inline-flex";

export function TutorHeader(props: TutorHeaderProps): React.JSX.Element {
  const {
    timerSeconds,
    timerRunning,
    timerChanged,
    sessionActive,
    onToggleTimer,
    onResetTimer,
    onFinishSession,
    onOpenFeedback,
  } = props;
  const [menuOpen, setMenuOpen] = useState(false);
  const [historyMessage, setHistoryMessage] = useState("");
  const menuRootRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !menuRootRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", closeOnPointerDown);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnPointerDown);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const safeSeconds = Math.max(0, Math.floor(timerSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  const timerStatus = timerRunning
    ? "Timer em andamento"
    : timerChanged
      ? "Timer pausado"
      : "Timer pronto";
  const menuItem = `flex min-h-11 w-full items-center rounded-lg px-3 py-2 text-left text-sm font-black transition-colors duration-150 hover:bg-solar-soft ${focusRing}`;

  return (
    <header className="relative z-40 flex h-[72px] items-center justify-between gap-1.5 border-b-[3px] border-ink bg-solar-cream px-3 text-ink sm:gap-3 sm:px-6">
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
        {/* min-w-11 porque abaixo de sm só sobra o círculo do "o", de 36px, e o
            alvo ficava sob o piso de 44 — que design.md §6 trata como requisito
            de acessibilidade, não como preferência. */}
        <Link
          aria-label="Studdo — página inicial"
          className={`inline-flex h-11 items-center rounded-lg ${focusRing}`}
          href="/"
        >
          <Wordmark className="text-[1.35rem] sm:text-[1.65rem]" />
        </Link>

        <div className="relative" ref={menuRootRef}>
          <button
            aria-controls="tutor-navigation-menu"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            className={`tactile inline-flex size-11 items-center justify-center gap-2 rounded-lg bg-white text-sm font-black sm:w-auto sm:px-3 ${focusRing}`}
            onClick={() => setMenuOpen((open) => !open)}
            ref={menuButtonRef}
            type="button"
          >
            <Icon name="menu" />
            <span className="hidden sm:inline">Menu</span>
          </button>

          {menuOpen ? (
            <nav
              aria-label="Navegação do tutor"
              className="absolute left-0 top-[calc(100%+0.75rem)] z-50 w-60 rounded-2xl border-[3px] border-ink bg-white p-3 shadow-sd-md"
              id="tutor-navigation-menu"
            >
              <ul className="space-y-1">
                {menuLinks.map((item) => (
                  <li key={item.href}>
                    <Link className={menuItem} href={item.href} onClick={() => setMenuOpen(false)}>
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li className="border-t-2 border-ink pt-1">
                  <button
                    className={menuItem}
                    onClick={() => {
                      setHistoryMessage("Histórico é uma demonstração nesta versão.");
                      setMenuOpen(false);
                    }}
                    type="button"
                  >
                    Histórico
                  </button>
                </li>
                {timerChanged ? (
                  <li className="min-[520px]:hidden">
                    <button
                      className={menuItem}
                      onClick={() => {
                        onResetTimer();
                        setMenuOpen(false);
                      }}
                      type="button"
                    >
                      Reiniciar timer
                    </button>
                  </li>
                ) : null}
                <li className="min-[520px]:hidden">
                  <button
                    className={menuItem}
                    onClick={() => {
                      onOpenFeedback();
                      setMenuOpen(false);
                    }}
                    type="button"
                  >
                    Enviar feedback
                  </button>
                </li>
              </ul>
            </nav>
          ) : null}
        </div>
      </div>

      <div className="flex min-w-0 items-center justify-end gap-1 sm:gap-2">
        <time
          aria-label={`Tempo restante: ${formattedTime}. ${timerStatus}.`}
          className="inline-flex h-11 min-w-[64px] shrink-0 items-center justify-center gap-1.5 rounded-full border-[3px] border-ink bg-white px-2 font-mono text-xs font-black tabular-nums sm:h-10 sm:min-w-[92px] sm:px-3 sm:text-sm"
          dateTime={`PT${safeSeconds}S`}
          role="timer"
        >
          <span className="hidden sm:block">
            <Icon name="timer" />
          </span>
          {formattedTime}
        </time>

        <button
          aria-label={timerRunning ? "Pausar timer" : "Focar com o timer"}
          className={`tactile inline-flex size-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-solar text-xs font-black min-[760px]:h-10 min-[760px]:w-auto min-[760px]:px-3 min-[760px]:text-sm ${focusRing}`}
          onClick={onToggleTimer}
          type="button"
        >
          <Icon name={timerRunning ? "pause" : "play"} />
          <span className="hidden min-[760px]:inline">{timerRunning ? "Pausar" : "Focar"}</span>
        </button>

        {timerChanged ? (
          <button
            aria-label="Reiniciar timer"
            className={`tactile size-11 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-white text-xs font-black ${compact} min-[900px]:h-10 min-[900px]:w-auto min-[900px]:px-3 min-[900px]:text-sm ${focusRing}`}
            onClick={onResetTimer}
            type="button"
          >
            <Icon name="reset" />
            <span className="hidden min-[900px]:inline">Reiniciar</span>
          </button>
        ) : null}

        {sessionActive ? (
          <button
            aria-label="Finalizar sessão"
            className={`tactile inline-flex size-11 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-coral text-xs font-black min-[1120px]:h-10 min-[1120px]:w-auto min-[1120px]:px-3 min-[1120px]:text-sm ${focusRing}`}
            onClick={onFinishSession}
            type="button"
          >
            <Icon name="close" />
            <span className="hidden min-[1120px]:inline">Finalizar sessão</span>
          </button>
        ) : null}

        <button
          aria-label="Enviar feedback"
          className={`tactile size-11 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-sky-pop text-xs font-black ${compact} min-[1120px]:h-10 min-[1120px]:w-auto min-[1120px]:px-3 min-[1120px]:text-sm ${focusRing}`}
          onClick={onOpenFeedback}
          type="button"
        >
          <Icon name="feedback" />
          <span className="hidden min-[1120px]:inline">Enviar feedback</span>
        </button>
      </div>

      <p
        aria-live="polite"
        className={`absolute right-3 top-[calc(100%+0.75rem)] z-50 max-w-[calc(100vw-1.5rem)] rounded-xl border-[3px] border-ink bg-solar px-4 py-2 text-sm font-black shadow-sd-md ${historyMessage ? "block" : "sr-only"}`}
        role="status"
      >
        {historyMessage}
      </p>
    </header>
  );
}
