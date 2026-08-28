import { cx } from "./types";

export type AccordionItem = {
  id: string;
  question: string;
  answer: string;
};

export type AccordionProps = {
  items: AccordionItem[];
  /** id do item que abre por padrao. */
  defaultOpenId?: string;
  className?: string;
};

/** Perguntas em `details` nativo - abre sem JavaScript. O sinal gira 45 graus. */
export function Accordion({ items, defaultOpenId, className }: AccordionProps) {
  return (
    <div className={cx("sd-accordion", className)}>
      {items.map((item) => (
        <details
          className="sd-accordion__item"
          key={item.id}
          open={item.id === defaultOpenId}
        >
          <summary className="sd-accordion__summary sd-focusable">
            {item.question}
            <span aria-hidden="true" className="sd-accordion__mark">
              +
            </span>
          </summary>
          <p className="sd-accordion__body">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
