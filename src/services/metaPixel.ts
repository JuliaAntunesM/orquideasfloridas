import { TRACKING, type ConsentStatus } from '../config/tracking';

/**
 * Wrapper do Meta Pixel (fbq).
 *
 * - Só injeta o script quando há pixelId configurado E consentimento.
 * - Se não estiver configurado/consentido, `track` é um no-op seguro.
 * - Nunca envia respostas individuais ou dados pessoais.
 */

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

let initialized = false;

export function getConsent(): ConsentStatus {
  try {
    return (localStorage.getItem(TRACKING.consentKey) as ConsentStatus) ?? 'unset';
  } catch {
    return 'unset';
  }
}

export function setConsent(status: 'granted' | 'denied'): void {
  try {
    localStorage.setItem(TRACKING.consentKey, status);
  } catch {
    /* noop */
  }
  if (status === 'granted') initPixel();
}

export function trackingEnabled(): boolean {
  return Boolean(TRACKING.pixelId) && getConsent() === 'granted';
}

export function initPixel(): void {
  if (initialized || !trackingEnabled()) return;
  initialized = true;

  const w = window as Window & { fbq?: (...args: unknown[]) => void };
  if (!w.fbq) {
    const fbq = (...args: unknown[]) => {
      (fbq.queue as unknown[]).push(args);
    };
    fbq.queue = [] as unknown[];
    w.fbq = fbq as Window['fbq'];
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
  }
  w.fbq?.('init', TRACKING.pixelId);
  // PageView no init: cobre tanto a carga inicial (consentimento já dado)
  // quanto o momento em que a visitante concede consentimento no banner.
  w.fbq?.('track', 'PageView');
}

/** Dispara um evento se o tracking estiver ativo. */
export function track(event: string, params?: Record<string, unknown>): void {
  if (!trackingEnabled() || !window.fbq) return;
  const standard = ['PageView', 'ViewContent', 'InitiateCheckout', 'Purchase'].includes(event);
  window.fbq(standard ? 'track' : 'trackCustom', event, params ?? {});
}
