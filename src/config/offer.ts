/**
 * Configuração comercial da oferta.
 *
 * - `price`: alterável aqui; nunca exibido durante o quiz.
 * - `externalUrl`: se preenchida (ou via VITE_OFFER_URL), o CTA final do
 *   resultado aponta para ela com `?perfil=<slug>`. Se vazia, usamos a
 *   página de vendas demo interna em /oferta.
 */
export const OFFER = {
  productName: 'Meu Plano Orquídeas Floridas',
  price: 'R$ 37,90',
  externalUrl: import.meta.env.VITE_OFFER_URL ?? '',
} as const;
