import { AULAS } from '../config';
import { aulasAnalytics } from '../analytics';

interface Props {
  checkoutUrl: string;
}

/**
 * Barra fixa de conversão — só é renderizada após a prévia terminar
 * (o componente pai só a monta no estado C) e some após a compra.
 */
export function ConversionBar({ checkoutUrl }: Props) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-forest px-4 py-2.5 shadow-lg">
      <div className="mx-auto flex max-w-[520px] items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-medium text-white/85">
            {AULAS.modulesCount} módulos completos
          </p>
          <p className="font-display text-[17px] font-bold leading-tight text-white">
            {AULAS.price}
          </p>
        </div>
        <a
          href={checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => aulasAnalytics.unlockButtonClicked('barra-fixa')}
          className="flex min-h-[46px] shrink-0 items-center gap-2 rounded-2xl bg-orchid px-5 text-[14px] font-bold text-white transition-colors hover:bg-orchid/90"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 7.5-2" />
          </svg>
          Desbloquear agora
        </a>
      </div>
    </div>
  );
}
