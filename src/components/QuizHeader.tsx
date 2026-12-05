import { Logo } from './Logo';
import { ProgressBar } from './ProgressBar';

interface Props {
  progress: number;
  canGoBack: boolean;
  onBack: () => void;
}

export function QuizHeader({ progress, canGoBack, onBack }: Props) {
  return (
    <header className="sticky top-0 z-10 bg-cream/95 backdrop-blur-sm border-b border-line">
      <div className="mx-auto max-w-[520px] px-4 pt-2 pb-2">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            disabled={!canGoBack}
            aria-label="Voltar para a pergunta anterior"
            className={`min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-full transition-colors ${
              canGoBack
                ? 'text-forest hover:bg-sage'
                : 'text-line cursor-default'
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <Logo compact />
          <span className="min-w-[44px] text-right text-sm font-medium text-ink">
            {progress}%
          </span>
        </div>
        <div className="mt-2">
          <ProgressBar percent={progress} />
        </div>
      </div>
    </header>
  );
}
