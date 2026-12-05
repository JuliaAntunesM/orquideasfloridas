import { useCallback, useMemo, useState } from 'react';
import {
  advanceScreen,
  answeredCount,
  applyAnswer,
  completeQuiz,
  currentNode,
  currentNodeId,
  deriveProfile,
  goBack,
} from '../engine/quizEngine';
import { progressPercent } from '../engine/progressCalculator';
import { clearSession, saveSession } from '../services/sessionStorage';
import type { QuizState } from '../types/quiz';

export function useQuiz(initial: QuizState) {
  const [state, setState] = useState<QuizState>(initial);

  /**
   * Responde o nó `nodeId`. A resposta só é aplicada se esse ainda for o
   * nó atual — um duplo clique chega com o nodeId antigo e é ignorado.
   */
  const answer = useCallback((nodeId: string, optionIds: string[]) => {
    setState((prev) => {
      const next = applyAnswer(prev, optionIds, nodeId);
      saveSession(next);
      return next;
    });
  }, []);

  const next = useCallback(() => {
    setState((prev) => {
      const n = advanceScreen(prev);
      saveSession(n);
      return n;
    });
  }, []);

  const back = useCallback(() => {
    setState((prev) => {
      const n = goBack(prev);
      saveSession(n);
      return n;
    });
  }, []);

  const finish = useCallback(() => {
    setState((prev) => {
      const n = completeQuiz(prev);
      saveSession(n);
      return n;
    });
  }, []);

  const restart = useCallback(() => {
    clearSession();
    const fresh: QuizState = {
      ...initial,
      path: ['q1'],
      answers: {},
      completed: false,
      startedAt: Date.now(),
    };
    setState(fresh);
    saveSession(fresh);
  }, [initial]);

  const node = currentNode(state);
  const profile = useMemo(() => deriveProfile(state), [state]);

  return {
    state,
    node,
    nodeId: currentNodeId(state),
    profile,
    progress: progressPercent(state),
    answered: answeredCount(state),
    canGoBack: state.path.length > 1,
    answer,
    next,
    back,
    finish,
    restart,
  };
}
