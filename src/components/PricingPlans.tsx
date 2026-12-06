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
  url: string;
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
    ctaClass: 'bg-green-600 hover:bg-green-700',
    cardClass: 'border-red-500',
    badgeClass: 'bg-red-600 text-white',
    url: 'https://lastlink.com/p/CD0BC5594/checkout-payment/',
  },
  {
    id: 'mensal',
    badge: 'MAIS ESCOLHIDO',
    name: 'Completo',
    tagline: 'O plano inteiro, sempre atualizado',
    price: 'R$ 37,90',
    priceSuffix: '/mês',
    priceNote: 'menos de R$ 1,27 por dia • cancele quando quiser',
    features: [
      'Tudo do Plano Essencial',
      'Todas as videoaulas do Método RNF',
      'Conteúdos e aulas novas todo mês',
      'Calendário de cuidados do ano inteiro',
      'Guias ilustrados sempre atualizados',
    ],
    cta: 'QUERO O PLANO COMPLETO',
    ctaClass: 'bg-green-600 hover:bg-green-700',
    cardClass: 'border-orchid shadow-md',
    badgeClass: 'bg-orchid text-white',
    url: 'https://lastlink.com/p/C3DDBDBE9/checkout-payment/',
  },
  {
    id: 'premium',
    badge: 'LEVA TUDO',
    name: 'Premium',
    tagline: 'Tudo do Completo + uma biblioteca de presente',
    price: 'R$ 97,99',
    priceNote: 'pagamento único • acesso imediato',
    anchorNote: 'Somando tudo, são mais de R$ 260 em conteúdo — por R$ 97,99',
    features: [
      'Tudo do Plano Completo',
      'PRESENTE: Biblioteca extra — orquídeas, flores e plantas ornamentais',
      'PRESENTE: Guia para deixar a casa verde com outras plantas',
      'PRESENTE: Multiplicação e mudinhas, do zero ao orquidário',
      'PRESENTE: Aulas extras de jardinagem e cuidados',
    ],
    cta: 'QUERO LEVAR TUDO',
    ctaClass: 'bg-green-600 hover:bg-green-700',
    cardClass: 'border-forest',
    badgeClass: 'bg-forest text-white',
    url: 'https://lastlink.com/p/CD545735B/checkout-payment/',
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

function Gift() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13" />
      <path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8" />
      <path d="M12 8c-2.5 0-4.5-1-4.5-2.75S9 2.5 10.5 2.5 12 5 12 8zm0 0c2.5 0 4.5-1 4.5-2.75S15 2.5 13.5 2.5 12 5 12 8z" />
    </svg>
  );
}

function FeatureItem({ text }: { text: string }) {
  const isGift = text.startsWith('PRESENTE:');
  if (isGift) {
    return (
      <li className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-[14px] font-medium text-forest">
        <Gift />
        <span>
          <span className="font-bold uppercase tracking-wide text-amber-700">Presente</span>
          {' — '}
          {text.slice('PRESENTE:'.length).trim()}
        </span>
      </li>
    );
  }
  return (
    <li className="flex items-start gap-2.5 rounded-xl border border-line bg-cream px-3.5 py-2.5 text-[14px] font-medium text-forest">
      <Check />
      {text}
    </li>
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
              className={`rounded-2xl border-2 bg-white p-5 text-center shadow-sm transition-opacity ${plan.cardClass} ${isFlash && !expired ? 'flash-glow' : ''} ${disabled ? 'opacity-50' : ''}`}
            >
              <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] ${disabled ? 'bg-line text-ink' : `${plan.badgeClass} shine`}`}>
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
                  <FeatureItem key={f} text={f} />
                ))}
              </ul>

              {plan.anchorNote && (
                <p className={`mt-3 text-[13px] font-semibold ${isFlash ? 'text-red-600' : 'text-orchid'}`}>
                  {plan.anchorNote}
                </p>
              )}

              {disabled ? (
                <span className="mt-4 flex min-h-[54px] w-full cursor-not-allowed items-center justify-center rounded-2xl bg-line px-6 text-[16px] font-bold text-ink">
                  TEMPO ESGOTADO
                </span>
              ) : (
                <a
                  href={plan.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => analytics.offerClick(`${perfil || 'generico'}:${plan.id}`)}
                  className={`mt-4 flex min-h-[54px] w-full items-center justify-center rounded-2xl px-6 text-center text-[16px] font-bold text-white transition-colors ${plan.ctaClass} cta-pulse`}
                >
                  {plan.id === 'mensal' && cta ? cta : plan.cta}
                </a>
              )}
            </div>
          );
        })}
      </div>

      <p className="mt-4 text-center text-[12px] text-ink">
        Pagamento seguro via LastLink • Acesso imediato após a confirmação
      </p>
    </section>
  );
}
