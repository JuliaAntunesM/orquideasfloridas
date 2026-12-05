import type { QuizNode } from '../types/quiz';

interface Props {
  node: QuizNode;
  title: string;
  subtitle?: string;
  selected?: string[];
  onSelect: (optionId: string) => void;
}

/** Pergunta textual: cards verticais, seleção única, avanço automático. */
export function TextQuestion({ node, title, subtitle, selected = [], onSelect }: Props) {
  return (
    <div className="screen-enter">
      <h1 className="font-display text-[23px] sm:text-[28px] font-semibold leading-tight text-forest">
        {title}
      </h1>
      {subtitle && <p className="mt-1.5 text-[15px] text-ink">{subtitle}</p>}

      <div className="mt-4 flex flex-col gap-2" role="radiogroup" aria-label={title}>
        {(node.options ?? []).map((opt) => {
          const active = selected.includes(opt.id);
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onSelect(opt.id)}
              className={`group flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border-2 bg-white px-3.5 py-2 text-left transition-all ${
                active
                  ? 'border-orchid bg-blush/20 shadow-sm'
                  : 'border-line hover:border-moss hover:shadow-sm'
              }`}
            >
              <span className="text-[16px] font-medium leading-snug text-forest">
                {opt.label}
              </span>
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                  active ? 'border-orchid bg-orchid' : 'border-line bg-white group-hover:border-moss'
                }`}
                aria-hidden="true"
              >
                {active && (
                  <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
