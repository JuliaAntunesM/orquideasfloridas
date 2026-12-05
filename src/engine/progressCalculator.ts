import { TOTAL_QUESTIONS } from '../data/questions';
import { answeredCount } from './quizEngine';
import type { QuizState } from '../types/quiz';

/**
 * Progresso real da jornada: perguntas respondidas / total esperado.
 * Telas educativas, de perfil, método e transição não contam.
 *
 * TOTAL_QUESTIONS vem da variante ativa (padrão: jornada completa = 13).
 * Se uma variante curta for criada, basta ajustar a configuração dela.
 */
export function progressPercent(state: QuizState): number {
  const answered = answeredCount(state);
  return Math.min(100, Math.round((answered / TOTAL_QUESTIONS) * 100));
}

/** Marcos de tracking já atingidos (25/50/75). */
export function reachedMilestones(
  state: QuizState,
  milestones: readonly number[],
): number[] {
  const pct = progressPercent(state);
  return milestones.filter((m) => pct >= m);
}
