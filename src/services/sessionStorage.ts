import { QUIZ_VERSION } from '../engine/quizEngine';
import { TRACKING } from '../config/tracking';
import type { QuizState } from '../types/quiz';

/**
 * Persistência da sessão do quiz em sessionStorage:
 * - sobrevive a atualizações de página;
 * - expira ao fechar a aba (não é storage permanente);
 * - valida versão e integridade básica antes de restaurar.
 */

export function saveSession(state: QuizState): void {
  try {
    sessionStorage.setItem(TRACKING.sessionKey, JSON.stringify(state));
  } catch {
    // storage indisponível — o quiz continua funcionando sem persistência
  }
}

export function loadSession(): QuizState | undefined {
  try {
    const raw = sessionStorage.getItem(TRACKING.sessionKey);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as QuizState;
    if (
      parsed.version !== QUIZ_VERSION ||
      !Array.isArray(parsed.path) ||
      parsed.path.length === 0 ||
      typeof parsed.answers !== 'object'
    ) {
      clearSession();
      return undefined;
    }
    return parsed;
  } catch {
    clearSession();
    return undefined;
  }
}

export function clearSession(): void {
  try {
    sessionStorage.removeItem(TRACKING.sessionKey);
  } catch {
    /* noop */
  }
}
