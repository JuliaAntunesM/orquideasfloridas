import { useEffect, useRef } from 'react';
import { analytics, TRACKING } from '../services/analytics';
import type { QuizState } from '../types/quiz';
import { progressPercent } from '../engine/progressCalculator';
import { deriveProfile } from '../engine/quizEngine';

/**
 * Dispara eventos de funil conforme o estado do quiz evolui.
 * Eventos são idempotentes (cada marco dispara uma única vez por sessão).
 */
export function useTracking(state: QuizState, nodeId: string) {
  const seenScreens = useRef(new Set<string>());

  useEffect(() => {
    analytics.pageView();
  }, []);

  useEffect(() => {
    if (!seenScreens.current.has(nodeId)) {
      seenScreens.current.add(nodeId);
    }
    const pct = progressPercent(state);
    for (const m of TRACKING.milestones) {
      if (pct >= m) analytics.milestone(m);
    }
  }, [state, nodeId]);
}

export function trackQuizStart(state: QuizState): void {
  analytics.quizStart(deriveProfile(state).initialCondition);
}

export function trackQuestionAnswered(nodeId: string, phase: string, state: QuizState): void {
  analytics.questionAnswered(nodeId, phase, progressPercent(state));
}
