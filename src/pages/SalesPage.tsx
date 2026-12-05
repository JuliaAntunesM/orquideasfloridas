import { useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { Footer } from '../components/Footer';
import { imageAlt, imageSrc } from '../data/imageManifest';
import { loadSession } from '../services/sessionStorage';
import { generateResult } from '../engine/resultGenerator';
import { deriveProfile } from '../engine/quizEngine';
import { OBJECTION_ARGUMENTS } from '../data/educationalMessages';
import { OFFER } from '../config/offer';
import { analytics } from '../services/analytics';

/**
 * Página de vendas de demonstração.
 *
 * Recebe ?perfil=<slug> e usa a sessão local para personalizar headline,
 * benefícios, quebra de objeção e CTA. Sem sessão válida, exibe a versão
 * genérica. O produto e o preço são os mesmos para todos os perfis —
 * muda apenas o motivo pelo qual cada pessoa deseja comprá-lo.
 */

interface SalesCopy {
  headline: string;
  subheadline: string;
  image: string;
  benefits: string[];
  cta: string;
}

const GENERIC: SalesCopy = {
  headline: 'Aprenda a cuidar das suas orquídeas com o Método RNF',
  subheadline:
    'Um caminho organizado de aprendizado: recuperar, nutrir e florescer — com videoaulas, guias ilustrados e calendários de cuidados.',
  image: 'resultado_floracao',
  benefits: [
    'Videoaulas simples e diretas',
    'Guias ilustrados passo a passo',
    'Calendário de cuidados para consultar sempre',
    'Cuidados com rega, luz, adubo, vasos e substratos',
    'Recuperação de plantas e prevenção de problemas',
  ],
  cta: 'QUERO MEU PLANO ORQUÍDEAS FLORIDAS',
};

const BY_PROFILE: Record<string, SalesCopy> = {
  floracao: {
    headline: 'O caminho para ver suas orquídeas florescerem novamente',
    subheadline:
      'Seu plano foi organizado a partir das suas respostas: entenda os ciclos, ajuste luz, rega e nutrição e prepare suas plantas para novas florações.',
    image: 'resultado_floracao',
    benefits: [
      'Entenda os ciclos naturais de floração',
      'Aprenda os cuidados depois que as flores caem',
      'Saiba como avaliar luz e nutrição sem adivinhar',
      'Videoaulas curtas + guias ilustrados',
      'Calendário de cuidados para o dia a dia',
    ],
    cta: 'QUERO MINHAS ORQUÍDEAS FLORIDAS',
  },
  manutencao: {
    headline: 'Cuide ainda melhor das suas orquídeas floridas',
    subheadline:
      'Seu plano valoriza a beleza que você já conquistou: cuidados durante a floração, nutrição e preparação para os próximos ciclos.',
    image: 'resultado_manutencao',
    benefits: [
      'Cuidados certos durante e depois da floração',
      'Como fazer as flores durarem mais',
      'Rotina de rega e adubação organizada',
      'Videoaulas curtas + guias ilustrados',
      'Calendário de cuidados para o dia a dia',
    ],
    cta: 'QUERO CUIDAR AINDA MELHOR DAS MINHAS ORQUÍDEAS',
  },
  recuperacao: {
    headline: 'Aprenda a recuperar as orquídeas que você tanto ama',
    subheadline:
      'Seu plano começa pelo essencial: ler os sinais de folhas, raízes e substrato antes de gastar com produtos — e cuidar com segurança.',
    image: 'resultado_recuperacao',
    benefits: [
      'Aprenda a ler folhas, raízes e substrato',
      'Cuidados de recuperação e prevenção',
      'Como avaliar rega e evitar erros comuns',
      'Videoaulas curtas + guias ilustrados',
      'Calendário de cuidados para o dia a dia',
    ],
    cta: 'QUERO APRENDER A RECUPERAR MINHAS ORQUÍDEAS',
  },
  colecao: {
    headline: 'Desenvolva sua coleção de orquídeas com confiança',
    subheadline:
      'Seu plano vai além do básico: variedades, multiplicação e organização do cultivo para uma coleção cada vez mais bonita.',
    image: 'resultado_colecao',
    benefits: [
      'Cuidados específicos para cada variedade',
      'Técnicas de multiplicação e mudinhas',
      'Organização do espaço de cultivo',
      'Videoaulas curtas + guias ilustrados',
      'Calendário de cuidados para o dia a dia',
    ],
    cta: 'QUERO DESENVOLVER MINHA COLEÇÃO',
  },
  iniciante: {
    headline: 'Comece a cultivar orquídeas com confiança desde o início',
    subheadline:
      'Seu plano foi feito para quem está começando: escolha da planta, luz, rega e uma rotina simples de cuidados.',
    image: 'resultado_iniciante',
    benefits: [
      'Como escolher uma orquídea saudável',
      'O básico de luz, rega, vasos e substratos',
      'Rotina simples de cuidados semanais',
      'Videoaulas curtas + guias ilustrados',
      'Calendário de cuidados para o dia a dia',
    ],
    cta: 'QUERO COMEÇAR A CULTIVAR ORQUÍDEAS',
  },
};

export function SalesPage() {
  const [params] = useSearchParams();
  const perfil = params.get('perfil') ?? '';

  const session = useMemo(() => loadSession(), []);
  const profile = useMemo(
    () => (session ? deriveProfile(session) : undefined),
    [session],
  );
  const result = useMemo(
    () => (session?.completed ? generateResult(session) : undefined),
    [session],
  );

  useEffect(() => {
    analytics.viewContent();
  }, []);

  const copy = BY_PROFILE[perfil] ?? GENERIC;
  const objection =
    profile?.mainObjection ? OBJECTION_ARGUMENTS[profile.mainObjection] : undefined;

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <header className="border-b border-line px-4 py-4">
        <div className="mx-auto max-w-[520px]"><Logo compact /></div>
      </header>

      <main className="mx-auto w-full max-w-[520px] flex-1 px-4 pb-12 pt-8 sm:px-6">
        <p className="text-center text-[13px] font-semibold uppercase tracking-[0.2em] text-orchid">
          {OFFER.productName}
        </p>
        <h1 className="mt-3 text-center font-display text-[28px] sm:text-[34px] font-bold leading-tight text-forest">
          {copy.headline}
        </h1>
        <p className="mx-auto mt-3 max-w-[440px] text-center text-[16px] leading-relaxed text-ink">
          {copy.subheadline}
        </p>

        <div className="mx-auto mt-6 aspect-[4/3] w-full max-w-[440px] overflow-hidden rounded-2xl bg-sage shadow-sm">
          <img src={imageSrc(copy.image)} alt={imageAlt(copy.image)} className="h-full w-full object-cover" />
        </div>

        <ul className="mt-7 flex flex-col gap-3">
          {copy.benefits.map((b) => (
            <li key={b} className="flex items-start gap-3 rounded-2xl border border-line bg-white px-4 py-3 text-[15px] font-medium text-forest">
              <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-orchid" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 13l4 4L19 7" />
              </svg>
              {b}
            </li>
          ))}
        </ul>

        {objection && (
          <p className="mt-5 rounded-2xl border-2 border-orchid/30 bg-blush/20 px-5 py-4 text-[15px] font-medium leading-relaxed text-forest">
            {objection}
          </p>
        )}

        {result && (
          <p className="mt-5 text-center text-[14px] italic text-ink">
            Plano montado a partir das suas respostas no quiz — {result.profileSummary.length} características consideradas.
          </p>
        )}

        <div className="mt-8 rounded-2xl border-2 border-forest bg-white p-6 text-center shadow-md">
          <p className="text-[15px] text-ink">Acesso completo por apenas</p>
          <p className="mt-1 font-display text-[40px] font-bold text-forest">{OFFER.price}</p>
          <p className="text-[13px] text-ink">Pagamento único • Acesso imediato na área de membros</p>
          <button
            type="button"
            onClick={() => analytics.offerClick(perfil || 'generico')}
            className="mt-5 min-h-[56px] w-full rounded-2xl bg-orchid px-6 text-[17px] font-bold text-white transition-colors hover:bg-orchid/90"
          >
            {copy.cta}
          </button>
          <p className="mt-3 text-[12px] text-ink">
            Página de demonstração — integrar aqui o checkout da plataforma de pagamento.
          </p>
        </div>

        {!session?.completed && (
          <p className="mt-6 text-center text-[14px] text-ink">
            Ainda não fez o quiz?{' '}
            <Link to="/quiz" className="font-semibold text-orchid underline">
              Descubra seu plano personalizado
            </Link>
          </p>
        )}
      </main>

      <Footer />
    </div>
  );
}

