import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { QuizHeader } from '../components/QuizHeader';
import { VisualQuestion } from '../components/VisualQuestion';
import { TextQuestion } from '../components/TextQuestion';
import { MultipleChoiceQuestion } from '../components/MultipleChoiceQuestion';
import { EducationalScreen } from '../components/EducationalScreen';
import { ProfileSummary } from '../components/ProfileSummary';
import { LearningTimeline } from '../components/LearningTimeline';
import { RNFMethod } from '../components/RNFMethod';
import { TransitionScreen } from '../components/TransitionScreen';
import { ConsentBanner } from '../components/ConsentBanner';
import { useInitialQuizState } from '../hooks/useSession';
import { useQuiz } from '../hooks/useQuiz';
import { useTracking, trackQuestionAnswered, trackQuizStart } from '../hooks/useTracking';
import { getEducationalContent, OBJECTION_ARGUMENTS } from '../data/educationalMessages';
import { resolveText } from '../engine/branchingRules';
import { BRAND } from '../config/brand';
import { analytics } from '../services/analytics';
import type { QuizProfile } from '../types/quiz';

/** Headline inicial adaptada ao anúncio de origem (?origem=). */
const ENTRY_HEADLINES: Record<string, string> = {
  floracao: 'Descubra o que pode estar dificultando novas florações das suas orquídeas.',
  recuperacao: 'Descubra por onde começar a cuidar das suas orquídeas enfraquecidas.',
  adubacao: 'Descubra quais cuidados de nutrição suas orquídeas podem precisar.',
  mudas: 'Descubra o caminho para desenvolver sua coleção de orquídeas.',
  iniciante: 'Descubra como começar a cultivar orquídeas em casa.',
  beleza: 'Descubra como cultivar orquídeas ainda mais lindas e saudáveis.',
};

const DEFAULT_HEADLINE = 'Descubra o caminho para ter orquídeas lindas, saudáveis e floridas!';
const DEFAULT_SUB =
  'Responda algumas perguntas e descubra um plano de aprendizado de acordo com suas orquídeas e seus objetivos.';

export function QuizPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const initial = useInitialQuizState(location.search);
  const quiz = useQuiz(initial);
  useTracking(quiz.state, quiz.nodeId);

  const { node, profile } = quiz;

  // ao mudar de tela, volta o foco/scroll ao topo — importante no mobile
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [quiz.nodeId]);

  const handleAnswer = (optionIds: string[]) => {
    const isFirst = quiz.state.answers['q1'] === undefined && quiz.nodeId === 'q1';
    quiz.answer(quiz.nodeId, optionIds);
    trackQuestionAnswered(quiz.nodeId, node.phase, quiz.state);
    if (isFirst) trackQuizStart(quiz.state);
  };

  const handleTransitionDone = () => {
    quiz.finish();
    analytics.quizComplete(profile.initialCondition);
    navigate('/resultado', { replace: true });
  };

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <QuizHeader progress={quiz.progress} canGoBack={quiz.canGoBack} onBack={quiz.back} />

      <main className="mx-auto w-full max-w-[520px] flex-1 px-4 pb-8 pt-4 sm:px-6">
        {quiz.nodeId === 'q1' && (
          <div className="screen-enter mb-3 text-center">
            <span className="inline-block rounded-full bg-sage px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-forest">
              Quiz gratuito • {BRAND.quizDurationMinutes} minutos
            </span>
            <h1 className="vh-h1 mt-2 font-display text-[22px] sm:text-[30px] font-bold leading-tight text-forest">
              {entryHeadline(profile)}
            </h1>
            <p className="vh-hide mx-auto mt-1.5 max-w-[440px] text-[14px] leading-snug text-ink">
              {DEFAULT_SUB}
            </p>
          </div>
        )}

        {renderNode()}

        {quiz.nodeId === 'q1' && (
          <p className="vh-small mt-3 text-center text-[12px] text-ink">
            Quiz gratuito • Personalizado • Sem compromisso
          </p>
        )}
        {quiz.nodeId === 'q1' && (
          <p className="vh-small mt-1 text-center text-[11px] text-ink/70">
            <a href="/privacidade" className="underline-offset-2 hover:underline">Privacidade</a>
            {' · '}
            <a href="/termos" className="underline-offset-2 hover:underline">Termos</a>
          </p>
        )}
      </main>

      <ConsentBanner />
    </div>
  );

  function entryHeadline(p: QuizProfile): string {
    return (p.entryCampaign && ENTRY_HEADLINES[p.entryCampaign]) || DEFAULT_HEADLINE;
  }

  function renderNode() {
    switch (node.type) {
      case 'visual':
        return (
          <VisualQuestion
            node={node}
            title={resolveText(node.title, profile)}
            subtitle={resolveText(node.subtitle, profile)}
            selected={quiz.state.answers[node.id]?.optionIds}
            onSelect={(id) => handleAnswer([id])}
          />
        );
      case 'text':
        return (
          <TextQuestion
            node={node}
            title={resolveText(node.title, profile)}
            subtitle={resolveText(node.subtitle, profile)}
            selected={quiz.state.answers[node.id]?.optionIds}
            onSelect={(id) => handleAnswer([id])}
          />
        );
      case 'multi':
        return (
          <MultipleChoiceQuestion
            key={node.id}
            node={node}
            title={resolveText(node.title, profile)}
            subtitle={resolveText(node.subtitle, profile)}
            selected={quiz.state.answers[node.id]?.optionIds}
            onConfirm={handleAnswer}
          />
        );
      case 'educational': {
        const content = getEducationalContent(node.id, profile) ?? {
          title: resolveText(node.title, profile),
          text: resolveText(node.body, profile),
          image: node.image ?? '',
        };
        const objectionText =
          node.id === 'objecao_msg' && profile.mainObjection
            ? OBJECTION_ARGUMENTS[profile.mainObjection]
            : undefined;
        return (
          <EducationalScreen
            content={content}
            ctaLabel={node.ctaLabel ?? 'CONTINUAR'}
            objectionText={objectionText}
            onContinue={quiz.next}
          />
        );
      }
      case 'profile':
        return <ProfileSummary profile={profile} onContinue={quiz.next} />;
      case 'timeline':
        return <LearningTimeline profile={profile} onContinue={quiz.next} />;
      case 'method':
        return <RNFMethod profile={profile} onContinue={quiz.next} />;
      case 'transition':
        return <TransitionScreen tasks={node.tasks ?? []} onDone={handleTransitionDone} />;
      default:
        return null;
    }
  }
}
