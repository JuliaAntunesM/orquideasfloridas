import { useEffect, useMemo, type MouseEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { ResultScreen } from '../components/ResultScreen';
import { Footer } from '../components/Footer';
import { generateResult, buildOfferUrl } from '../engine/resultGenerator';
import { loadSession } from '../services/sessionStorage';
import { analytics } from '../services/analytics';
import { OFFER } from '../config/offer';

export function ResultPage() {
  const navigate = useNavigate();
  const session = useMemo(() => loadSession(), []);
  const result = useMemo(
    () => (session?.completed ? generateResult(session) : undefined),
    [session],
  );

  useEffect(() => {
    if (result) analytics.resultView(result.templateId);
  }, [result]);

  // Fallback: resultado acessado sem sessão válida
  if (!result) {
    return (
      <div className="flex min-h-screen flex-col bg-cream">
        <header className="border-b border-line px-4 py-4">
          <div className="mx-auto max-w-[520px]"><Logo compact /></div>
        </header>
        <main className="mx-auto flex w-full max-w-[520px] flex-1 flex-col items-center justify-center px-4 py-16 text-center">
          <h1 className="font-display text-[28px] font-semibold text-forest">
            Seu plano personalizado ainda não foi criado
          </h1>
          <p className="mt-3 max-w-[400px] text-[16px] leading-relaxed text-ink">
            Responda o quiz gratuito para descobrir um plano de aprendizado de
            acordo com suas orquídeas e seus objetivos.
          </p>
          <Link
            to="/quiz"
            className="mt-6 flex min-h-[52px] items-center rounded-2xl bg-forest px-8 text-[17px] font-semibold text-white"
          >
            FAZER O QUIZ GRATUITO
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const offerUrl = buildOfferUrl(result);

  const handleOfferClick = (e: MouseEvent<HTMLAnchorElement>) => {
    analytics.offerClick(result.profileSlug);
    // URL interna → navegação SPA (sem recarregar a página)
    if (offerUrl.startsWith('/')) {
      e.preventDefault();
      navigate(offerUrl);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <header className="border-b border-line px-4 py-4">
        <div className="mx-auto max-w-[520px]"><Logo compact /></div>
      </header>
      <main className="mx-auto w-full max-w-[520px] flex-1 px-4 pb-12 pt-8 sm:px-6">
        <ResultScreen result={result} offerUrl={offerUrl} onOfferClick={handleOfferClick} />
        <p className="mt-6 text-center text-[13px] text-ink">
          {OFFER.productName} • Acesso digital imediato • Pagamento único
        </p>
      </main>
      <Footer />
    </div>
  );
}
