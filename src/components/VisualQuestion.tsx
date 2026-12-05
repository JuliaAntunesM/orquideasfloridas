import { imageAlt, imageSrc } from '../data/imageManifest';
import type { QuizNode } from '../types/quiz';

interface Props {
  node: QuizNode;
  title: string;
  subtitle?: string;
  selected?: string[];
  onSelect: (optionId: string) => void;
}

/**
 * Pergunta visual: grade de cards com imagem, seleção única,
 * avanço automático (o clique já dispara a resposta).
 */
export function VisualQuestion({ node, title, subtitle, selected = [], onSelect }: Props) {
  const options = node.options ?? [];
  const gridOptions = node.layout === 'grid_plus' ? options.slice(0, 4) : options;
  const wideOptions = node.layout === 'grid_plus' ? options.slice(4) : [];

  return (
    <div className="screen-enter">
      <h1 className="font-display text-[26px] sm:text-[30px] font-semibold leading-tight text-forest">
        {title}
      </h1>
      {subtitle && <p className="mt-2 text-[16px] text-ink">{subtitle}</p>}

      <div className="mt-6 grid grid-cols-2 gap-3">
        {gridOptions.map((opt) => (
          <OptionCard
            key={opt.id}
            id={opt.id}
            label={opt.label}
            image={opt.image}
            selected={selected.includes(opt.id)}
            onSelect={onSelect}
          />
        ))}
      </div>

      {wideOptions.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => onSelect(opt.id)}
          className={`mt-3 flex min-h-[56px] w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-[17px] font-medium transition-all ${
            selected.includes(opt.id)
              ? 'border-orchid bg-blush/30 text-forest'
              : 'border-line bg-white text-forest hover:border-moss'
          }`}
        >
          {opt.image && (
            <img
              src={imageSrc(opt.image)}
              alt={imageAlt(opt.image)}
              className="h-12 w-12 shrink-0 rounded-xl object-cover"
              loading="lazy"
            />
          )}
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function OptionCard({
  id,
  label,
  image,
  selected,
  onSelect,
}: {
  id: string;
  label: string;
  image?: string;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      aria-pressed={selected}
      className={`overflow-hidden rounded-2xl border-2 bg-white text-left transition-all ${
        selected
          ? 'border-orchid shadow-md ring-2 ring-orchid/20'
          : 'border-line hover:border-moss hover:shadow-sm'
      }`}
    >
      <div className="aspect-[4/3] w-full bg-sage">
        {image && (
          <img
            src={imageSrc(image)}
            alt={imageAlt(image)}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        )}
      </div>
      <div className="flex min-h-[52px] items-center px-3 py-2.5 text-[15px] font-medium leading-snug text-forest">
        {label}
      </div>
    </button>
  );
}
