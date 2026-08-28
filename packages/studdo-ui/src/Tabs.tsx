import type { KeyboardEvent } from "react";
import { cx } from "./types";

export type TabItem = {
  id: string;
  label: string;
  /** Linha de apoio sob o rotulo. Opcional. */
  hint?: string;
};

export type TabsProps = {
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
  /** Rotulo do conjunto para leitor de tela. */
  label: string;
  orientation?: "vertical" | "horizontal";
  /** id do painel que as abas controlam. */
  controls?: string;
  className?: string;
};

/** Abas com navegacao por seta. A selecionada levanta 4px e ganha sombra. */
export function Tabs({
  items,
  value,
  onChange,
  label,
  orientation = "vertical",
  controls,
  className,
}: TabsProps) {
  const move = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys = ["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const forward = event.key === "ArrowDown" || event.key === "ArrowRight";
    const next = (index + (forward ? 1 : -1) + items.length) % items.length;
    onChange(items[next].id);
  };

  return (
    <div
      aria-label={label}
      aria-orientation={orientation}
      className={cx("sd-tabs", "sd-tabs--" + orientation, className)}
      role="tablist"
    >
      {items.map((item, index) => {
        const selected = item.id === value;
        return (
          <button
            aria-controls={controls}
            aria-selected={selected}
            className="sd-tab sd-focusable"
            key={item.id}
            onClick={() => onChange(item.id)}
            onKeyDown={(event) => move(event, index)}
            role="tab"
            tabIndex={selected ? 0 : -1}
            type="button"
          >
            <span className="sd-tab__label">{item.label}</span>
            {item.hint ? <span className="sd-tab__hint">{item.hint}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
