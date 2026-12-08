/**
 * Configuração de tracking.
 *
 * O Meta Pixel só é ativado quando:
 *  1. `pixelId` está configurado (VITE_META_PIXEL_ID);
 *  2. a visitante concedeu consentimento de cookies publicitários.
 *
 * Nunca enviamos respostas individuais ou dados pessoais para a Meta.
 */
export const TRACKING = {
  pixelId: import.meta.env.VITE_META_PIXEL_ID ?? '409955278741697',
  /** Chaves de consentimento/armazenamento. */
  consentKey: 'of_consent_v1',
  sessionKey: 'of_quiz_v1',
  /** Marcos de progresso que disparam eventos personalizados. */
  milestones: [25, 50, 75] as const,
} as const;

export type ConsentStatus = 'granted' | 'denied' | 'unset';
