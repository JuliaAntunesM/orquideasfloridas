import { useEffect } from 'react';
import { AULAS } from '../config';
import { aulasAnalytics } from '../analytics';

interface Props {
  checkoutUrl: string;
  onKeepExploring: () => void;
}

const BENEFITS = [
  'Descubra como estimular novas florações',
  'Aprenda o momento certo de regar',
  'Saiba como utilizar os adubos corretamente',
  'Aprenda a recuperar orquídeas debilitadas',
  'Descubra como produzir novas mudas',
  'Tenha acesso ao método completo',
];

/** Oferta de desbloqueio — só existe no DOM após a prévia terminar. */
export function PaywallOffer({ checkoutUrl, onKeepExploring }: Props) {
  useEffect(() => {
    aulasAnalytics.paywallViewed();
  }, []);

  return (
    <section
      id="oferta-aulas"
      aria-label="Desbloqueie o método completo"
      className="screen-enter scroll-mt-6"
    >
      <p className="mx-auto max-w-[440px] text-center text-[15px] leading-relaxed text-ink">
        Agora que você descobriu por que suas orquídeas podem passar meses sem
        florescer, chegou a hora de aprender o que fazer para estimular novas
        florações.
      </p>

      <div className="mt-4 rounded-3xl border-2 border-orchid/40 bg-white p-6 text-center shadow-lg">
        <h2 className="font-display text-[22px] font-semibold leading-tight text-forest">
          Quer descobrir o segredo e continuar sua aula?
        </h2>
        <p className="mt-2 text-[14px] text-ink">
          Desbloqueie a continuação desta aula e todos os {AULAS.modulesCount}{' '}
          módulos do {AULAS.productName}.
        </p>

        <ul className="mt-4 flex flex-col gap-2 text-left">
          {BENEFITS.map((b) => (
            <li key={b} className="flex items-start gap-2.5 text-[14px] font-medium text-forest">
              <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-orchid" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 13l4 4L19 7" />
              </svg>
              {b}
            </li>
          ))}
        </ul>

        <p className="mt-5 text-[13px] font-medium text-ink">Desbloqueie tudo por apenas</p>
        <p className="font-display text-[40px] font-bold leading-none text-forest">
          {AULAS.price}
        </p>
        <p className="mt-1 text-[12px] text-ink">{AULAS.priceNote}</p>

        <a
          href={checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => aulasAnalytics.unlockButtonClicked('paywall')}
          className="cta-pulse mt-4 flex min-h-[56px] w-full items-center justify-center rounded-2xl bg-orchid px-6 text-center text-[16px] font-bold text-white transition-colors hover:bg-orchid/90"
        >
          QUERO DESCOBRIR O SEGREDO
        </a>
        <p className="mt-2 text-[12px] font-semibold text-forest">
          Desbloqueie todos os {AULAS.modulesCount} módulos
        </p>
        <p className="mt-1.5 text-[11px] text-ink">
          Pagamento seguro • Acesso liberado após a confirmação do pagamento
        </p>

        <button
          type="button"
          onClick={onKeepExploring}
          className="mt-4 text-[12px] text-ink underline underline-offset-2"
        >
          Agora não — continuar explorando a plataforma
        </button>
      </div>
    </section>
  );
}
