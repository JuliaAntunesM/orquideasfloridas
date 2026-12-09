import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AULAS, buildCheckoutUrl, type ModuleDef } from '../aulas/config';
import { aulasAnalytics } from '../aulas/analytics';
import { loadAulasState, saveAulasState } from '../aulas/lib/state';
import { AulasHeader } from '../aulas/components/AulasHeader';
import { HeroBanner } from '../aulas/components/HeroBanner';
import { PreviewPlayer } from '../aulas/components/PreviewPlayer';
import { PaywallOffer } from '../aulas/components/PaywallOffer';
import { ModulesGrid } from '../aulas/components/ModulesGrid';
import { ConversionBar } from '../aulas/components/ConversionBar';
import { StudentModal } from '../aulas/components/StudentModal';
import { ConsentBanner } from '../components/ConsentBanner';
import { Footer } from '../components/Footer';
import { analytics } from '../services/analytics';

/**
 * Plataforma de aulas — Método RNF.
 *
 * Estados (spec item 14):
 *  A) visitante inicial: prévia disponível, zero oferta/preço no DOM
 *  B) assistindo: tempo contado só durante reprodução efetiva
 *  C) prévia concluída: oferta R$10,00 + barra fixa + módulos levam à oferta
 *  D) aluna: liberação de conteúdo — depende de validação no servidor
 *     (webhook do checkout + Supabase). Ver TODO no StudentModal.
 */
export function AulasPage() {
  const location = useLocation();
  const [previewDone, setPreviewDone] = useState(() => loadAulasState().previewDone);
  const [studentOpen, setStudentOpen] = useState(false);
  const [moduleNotice, setModuleNotice] = useState(false);

  const checkoutUrl = useMemo(() => buildCheckoutUrl(location.search), [location.search]);

  useEffect(() => {
    analytics.viewContent();
  }, []);

  const handlePreviewDone = () => {
    setPreviewDone(true);
    saveAulasState({ previewDone: true });
    aulasAnalytics.previewCompleted();
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleLockedClick = (mod: ModuleDef) => {
    aulasAnalytics.lockedModuleClicked(mod.id);
    if (!previewDone) {
      setModuleNotice(true);
      window.setTimeout(() => setModuleNotice(false), 6000);
    } else {
      scrollTo('oferta-aulas');
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <AulasHeader onStudent={() => setStudentOpen(true)} />

      <main className={`flex-1 ${previewDone ? 'pb-24' : 'pb-12'}`}>
        <HeroBanner lessonsDone={previewDone ? 1 : 0} lessonsTotal={AULAS.modulesCount + 1} />

        <div className="mx-auto w-full max-w-[520px] px-4 sm:max-w-[720px] sm:px-6">
          {/* Videoaula de prévia — mecanismo principal de conversão */}
          <section className="mt-6 text-center">
            <h2 className="font-display text-[22px] font-semibold leading-tight text-forest sm:text-[26px]">
              Assista como essa mulher recuperou a orquídea que ganhou de
              presente do Dia das Mães — quando estava prestes a perdê-la
            </h2>
            <p className="mx-auto mt-2 max-w-[440px] text-[14px] leading-relaxed text-ink">
              Uma entrevista que revela o detalhe que mudou tudo para as
              orquídeas dela — e pode mudar para as suas.
            </p>
            <div className="mt-4">
              <PreviewPlayer
                previewDone={previewDone}
                checkoutUrl={checkoutUrl}
                onDone={handlePreviewDone}
              />
            </div>
          </section>

          {/* Aviso ao tocar em módulo bloqueado antes da prévia */}
          {moduleNotice && (
            <div className="screen-enter mt-4 rounded-2xl border-2 border-orchid/40 bg-white p-4 text-center shadow-md">
              <p className="text-[14px] font-semibold text-forest">
                Comece pela aula gratuita para conhecer o {AULAS.productName}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setModuleNotice(false);
                  scrollTo('aula-gratuita');
                }}
                className="mt-2.5 min-h-[44px] rounded-xl bg-forest px-5 text-[14px] font-semibold text-white"
              >
                Assistir à aula gratuita
              </button>
            </div>
          )}

          {/* Oferta — só existe após a prévia (regra dos 30s) */}
          {previewDone && (
            <div className="mt-8">
              <PaywallOffer
                checkoutUrl={checkoutUrl}
                onKeepExploring={() => scrollTo('modulos-aulas')}
              />
            </div>
          )}

          <div id="modulos-aulas" className="scroll-mt-4">
            <ModulesGrid unlocked={false} onLockedClick={handleLockedClick} />
          </div>
        </div>
      </main>

      {previewDone && <ConversionBar checkoutUrl={checkoutUrl} />}
      {studentOpen && <StudentModal onClose={() => setStudentOpen(false)} />}

      <Footer />
      <ConsentBanner />
    </div>
  );
}
