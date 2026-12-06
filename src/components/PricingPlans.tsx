import { useEffect, useState } from 'react';
import { analytics } from '../services/analytics';

interface Plan {
  id: string;
  badge: string;
  name: string;
  tagline: string;
  price: string;
  priceSuffix?: string;
  priceNote: string;
  oldPrice?: string;
  anchorNote?: string;
  features: string[];
  cta: string;
  ctaClass: string;
  cardClass: string;
  badgeClass: string;
}

const PLANS: Plan[] = [
  {
    id: 'flash',
    badge: 'PROMOÇÃO RELÂMPAGO',
    name: 'Essencial',
    tagline: 'Para começar hoje mesmo',
    price: 'R$ 10',
    oldPrice: 'R$ 37,90',
    priceNote: 'pagamento único • acesso imediato',
    anchorNote: 'Somente enquanto o tempo durar',
    features: [
      'Seu plano de cuidados personalizado',
      'Guia ilustrado do Método RNF',
      '3 videoaulas para começar agora',
    ],
    cta: 'GARANTIR POR R$ 10',
    ctaClass: 'bg-red-600 hover:bg-red-700',
    cardClass: 'border-red-500',
    badgeClass: 'bg-red-600 text-white',
  },
  {
    id: 'mensal',
    badge: 'MAIS ESCOLHIDO',
    name: 'Completo',
    tagline: 'O plano inteiro, sempre atualizado',
    price: 'R$ 37',
    priceSuffix: '/mês',
    priceNote: 'menos de R$ 1,25 por dia • cancele quando quiser',
    features: [
      'Tudo do Plano Essencial',
      'Todas as videoaulas do Método RNF',
      'Conteúdos e aulas novas todo mês',
      'Calendário de cuidados do ano inteiro',
      'Guias ilustrados sempre atualizados',
    ],
    cta: 'QUERO O PLANO COMPLETO',
    ctaClass: 'bg-orchid hover:bg-orchid/90',
    cardClass: 'border-orchid shadow-md',
    badgeClass: 'bg-orchid text-white',
  },
  {
    id: 'premium',
    badge: 'LEVA TUDO',
    name: 'Premium',
    tagline: 'Tudo do Completo + uma biblioteca de presente',
    price: 'R$ 99',
    priceNote: 'pagamento único • acesso imediato',
    anchorNote: 'Somando tudo, são mais de R$ 260 em conteúdo — por R$ 99',
    features: [
      'Tudo do Plano Completo',
      'BÔNUS: Biblioteca extra — orquídeas, flores e plantas ornamentais',
      'BÔNUS: Guia para deixar a casa verde com outras plantas',
      'BÔNUS: Multiplicação e mudinhas, do zero ao orquidário',
      'BÔNUS: Aulas extras de jardinagem e cuidados',
    ],
    cta: 'QUERO LEVAR TUDO',
    ctaClass: 'bg-forest hover:bg-forest/90',
    cardClass: 'border-forest',
    badgeClass: 'bg-forest text-white',
  },
];

const FLASH_SECONDS = 30;

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-orchid" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

interface Props {
  perfil: string;
  /** CTA personalizada para o plano mensal (por perfil). */
  cta?: string;
}

/** Seção de preços: plano relâmpago com timer, mensal em destaque e premium com bônus. */
export function PricingPlans({ perfil, cta }: Props) {
  const [seconds, setSeconds] = useState(FLASH_SECONDS);
  const expired = seconds <= 0;

  useEffect(() => {
    if (expired) return;
    const t = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [expired]);

  const timer = `00:${String(Math.max(0, seconds)).padStart(2, '0')}`;

  return (
    <section className="mt-8" aria-label="Escolha seu plano">
      <h2 className="text-center font-display text-[22px] font-semibold text-forest">
        Escolha como quer receber seu plano
      </h2>
      <p className="mx-auto mt-2 max-w-[420px] text-center text-[14px] text-ink">
        O mesmo Método RNF que montou seu resultado — agora no formato ideal para você.
      </p>

      <div className="mt-5 flex flex-col gap-4">
        {PLANS.map((plan) => {
          const isFlash = plan.id === 'flash';
          const disabled = isFlash && expired;
          return (
            <div
              key={plan.id}
              className={`rounded-2xl border-2 bg-white p-5 text-center shadow-sm transition-opacity ${plan.cardClass} ${disabled ? 'opacity-50' : ''}`}
            >
              <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] ${disabled ? 'bg-line text-ink' : plan.badgeClass}`}>
                {disabled ? 'Promoção encerrada' : plan.badge}
              </span>

              <h3 className="mt-3 font-display text-[20px] font-semibold text-forest">
                Plano {plan.name}
              </h3>
              <p className="text-[13px] text-ink">{plan.tagline}</p>

              {isFlash && !expired && (
                <p className="mx-auto mt-3 inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-[14px] font-bold text-red-700">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-red-600" aria-hidden="true" />
                  Expira em <span className="tabular-nums">{timer}</span>
                </p>
              )}

              <div className="mt-3 flex items-baseline justify-center gap-2">
                {plan.oldPrice && (
                  <span className="text-[15px] text-ink line-through">{plan.oldPrice}</span>
                )}
                <span className={`font-display text-[36px] font-bold leading-none ${isFlash ? 'text-red-600' : 'text-forest'}`}>
                  {plan.price}
                </span>
                {plan.priceSuffix && (
                  <span className="text-[16px] font-semibold text-ink">{plan.priceSuffix}</span>
                )}
              </div>
              <p className="mt-1 text-[12px] text-ink">{plan.priceNote}</p>

              <ul className="mt-4 flex flex-col gap-2 text-left">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 rounded-xl border border-line bg-cream px-3.5 py-2.5 text-[14px] font-medium text-forest">
                    <Check />
                    {f}
                  </li>
                ))}
              </ul>

              {plan.anchorNote && (
                <p className={`mt-3 text-[13px] font-semibold ${isFlash ? 'text-red-600' : 'text-orchid'}`}>
                  {plan.anchorNote}
                </p>
              )}

              <button
                type="button"
                disabled={disabled}
                onClick={() => analytics.offerClick(`${perfil || 'generico'}:${plan.id}`)}
                className={`mt-4 min-h-[54px] w-full rounded-2xl px-6 text-[16px] font-bold text-white transition-colors ${disabled ? 'cursor-not-allowed bg-line' : plan.ctaClass}`}
              >
                {disabled ? 'TEMPO ESGOTADO' : plan.id === 'mensal' && cta ? cta : plan.cta}
              </button>
            </div>
          );
        })}
      </div>

      <p className="mt-4 text-center text-[12px] text-ink">
        Página de demonstração — integrar aqui o checkout da plataforma de pagamento.
      </p>
    </section>
  );
}
