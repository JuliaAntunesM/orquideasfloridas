import { track } from './metaPixel';
import { TRACKING } from '../config/tracking';

/**
 * Camada de analytics do funil.
 *
 * - Eventos do Meta Pixel: sem respostas individuais nem dados pessoais.
 * - Eventos internos: enfileirados em window.__ofAnalytics para futura
 *   integração com ferramenta própria (ID da pergunta, etapa, jornada,
 *   progresso, tempo) — nunca dados pessoais.
 */

declare global {
  interface Window {
    __ofAnalytics?: Record<string, unknown>[];
  }
}

const fired = new Set<string>();

function internal(payload: Record<string, unknown>): void {
  window.__ofAnalytics = window.__ofAnalytics ?? [];
  window.__ofAnalytics.push({ ...payload, ts: Date.now() });
}

function once(key: string, fn: () => void): void {
  if (fired.has(key)) return;
  fired.add(key);
  fn();
}

export const analytics = {
  pageView(): void {
    // O PageView real é disparado pelo initPixel (na carga e ao conceder
    // consentimento). Aqui só registramos o marco interno — disparar o
    // track aqui duplicaria o evento ou marcaria como "já enviado" antes
    // do consentimento.
    once('PageView', () => internal({ event: 'page_view' }));
  },
  quizStart(journey?: string): void {
    once('QuizStart', () => track('QuizStart', { journey }));
    internal({ event: 'quiz_start', journey });
  },
  milestone(pct: number): void {
    const name = `Quiz${pct}`;
    once(name, () => track(name));
    internal({ event: 'quiz_milestone', pct });
  },
  quizComplete(journey?: string): void {
    once('QuizComplete', () => track('QuizComplete', { journey }));
    internal({ event: 'quiz_complete', journey });
  },
  resultView(template: string): void {
    once('QuizResultView', () => track('QuizResultView', { template }));
    internal({ event: 'result_view', template });
  },
  offerClick(profileSlug: string): void {
    track('InitiateCheckout', { content_name: profileSlug });
    track('QuizOfferClick', { profile: profileSlug });
    internal({ event: 'offer_click', profile: profileSlug });
  },
  viewContent(): void {
    once('ViewContent', () => track('ViewContent'));
  },
  questionAnswered(nodeId: string, phase: string, progressPct: number): void {
    internal({ event: 'question_answered', nodeId, phase, progressPct });
  },
  screenView(nodeId: string, phase: string): void {
    internal({ event: 'screen_view', nodeId, phase });
  },
};

export { TRACKING };
