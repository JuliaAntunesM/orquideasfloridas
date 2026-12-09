/**
 * Persistência local do estado comercial da plataforma de aulas.
 *
 * Controla APENAS a apresentação (oferta visível ou não) — nunca é
 * prova de pagamento nem autorização para conteúdo premium, que só
 * deve ser liberado por validação no servidor (webhook do checkout).
 */

export interface AulasState {
  /** Prévia de 30s concluída neste navegador. */
  previewDone: boolean;
}

const KEY = 'of_aulas_v1';

const DEFAULT: AulasState = { previewDone: false };

export function loadAulasState(): AulasState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT };
    const parsed = JSON.parse(raw) as Partial<AulasState>;
    return { previewDone: Boolean(parsed.previewDone) };
  } catch {
    return { ...DEFAULT };
  }
}

export function saveAulasState(state: AulasState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* noop */
  }
}
