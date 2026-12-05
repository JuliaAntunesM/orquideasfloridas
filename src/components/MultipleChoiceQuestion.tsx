import { useState } from 'react';
import type { QuizNode } from '../types/quiz';

interface Props {
  node: QuizNode;
  title: string;
  subtitle?: string;
  selected?: string[];
  onConfirm: (optionIds: string[]) => void;
}

/**
 * Múltipla escolha: checkboxes + botão Continuar.
 * Alternativas com `exclusive: true` desmarcam as demais.
 */
export function MultipleChoiceQuestion({ node, title, subtitle, selected = [], onConfirm }: Props) {
  const [checked, setChecked] = useState<string[]>(selected);
  const options = node.options ?? [];

  const toggle = (id: string) => {
    const opt = options.find((x) => x.id === id);
    setChecked((prev) => {
      const isOn = prev.includes(id);
      if (isOn) return prev.filter((x) => x !== id);
      if (opt?.exclusive) return [id];
      return [...prev.filter((x) => !options.find((o) => o.id === x)?.exclusive), id];
    });
  };

  return (
    <div className="screen-enter">
      <h1 className="font-display text-[23px] sm:text-[28px] font-semibold leading-tight text-forest">
        {title}
      </h1>
      <p className="mt-1.5 text-[15px] text-ink">
        {subtitle ?? 'Você pode marcar mais de uma alternativa.'}
      </p>

      <div className="mt-4 flex flex-col gap-2">
        {options.map((opt) => {
          const active = checked.includes(opt.id);
          return (
            <button
              key={opt.id}
              type="button"
              role="checkbox"
              aria-checked={active}
              onClick={() => toggle(opt.id)}
              className={`flex min-h-[48px] w-full items-center gap-3 rounded-xl border-2 bg-white px-3.5 py-2 text-left transition-all ${
                active ? 'border-orchid bg-blush/20' : 'border-line hover:border-moss'
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 ${
                  active ? 'border-orchid bg-orchid' : 'border-line bg-white'
                }`}
                aria-hidden="true"
              >
                {active && (
                  <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </span>
              <span className="text-[16px] font-medium leading-snug text-forest">{opt.label}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        disabled={checked.length === 0}
        onClick={() => onConfirm(checked)}
        className="mt-4 min-h-[52px] w-full rounded-2xl bg-forest px-6 text-[16px] font-semibold text-white transition-all enabled:hover:bg-forest/90 disabled:opacity-40"
      >
        Continuar
      </button>
    </div>
  );
}
