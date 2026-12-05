import { useMemo } from 'react';
import { clearSession, loadSession, saveSession } from '../services/sessionStorage';
import type { QuizState } from '../types/quiz';
import { createInitialState } from '../engine/quizEngine';

const ALLOWED_UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
const ALLOWED_CAMPAIGNS = ['floracao', 'recuperacao', 'adubacao', 'mudas', 'iniciante', 'beleza'];

/** Captura ?origem= e UTMs da URL atual. */
export function captureEntryParams(search: string): {
  utm: Record<string, string>;
  campaign?: string;
} {
  const params = new URLSearchParams(search);
  const utm: Record<string, string> = {};
  for (const key of ALLOWED_UTM) {
    const v = params.get(key);
    if (v) utm[key] = v.slice(0, 120);
  }
  const origem = params.get('origem') ?? undefined;
  const campaign = origem && ALLOWED_CAMPAIGNS.includes(origem) ? origem : undefined;
  return { utm, campaign };
}

/**
 * Restaura a sessão salva ou cria uma nova com os parâmetros de entrada.
 */
export function useInitialQuizState(search: string): QuizState {
  return useMemo(() => {
    const saved = loadSession();
    if (saved) {
      // preserva UTMs/campanha novos se a visitante voltou por outro anúncio
      const { utm, campaign } = captureEntryParams(search);
      return {
        ...saved,
        utmParameters: { ...saved.utmParameters, ...utm },
        entryCampaign: campaign ?? saved.entryCampaign,
      };
    }
    const { utm, campaign } = captureEntryParams(search);
    return createInitialState(utm, campaign);
  }, [search]);
}

export { saveSession, clearSession, loadSession };
