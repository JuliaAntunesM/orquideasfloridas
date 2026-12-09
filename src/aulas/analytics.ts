import { track } from '../services/metaPixel';

/**
 * Eventos do funil da plataforma de aulas (Meta Pixel + fila interna).
 *
 * Jornada medida:
 *   PageView → PreviewStarted → Preview25/50/75 → PreviewCompleted →
 *   PaywallViewed → LockedModuleClicked → UnlockButtonClicked →
 *   InitiateCheckout → (Purchase somente após confirmação no servidor)
 */

function internal(payload: Record<string, unknown>): void {
  window.__ofAnalytics = window.__ofAnalytics ?? [];
  window.__ofAnalytics.push({ ...payload, ts: Date.now() });
}

const fired = new Set<string>();

function once(key: string, fn: () => void): void {
  if (fired.has(key)) return;
  fired.add(key);
  fn();
}

export const aulasAnalytics = {
  previewStarted(): void {
    once('PreviewStarted', () => track('PreviewStarted'));
    internal({ event: 'preview_started' });
  },
  previewMilestone(pct: 25 | 50 | 75): void {
    const name = `Preview${pct}`;
    once(name, () => track(name));
    internal({ event: 'preview_milestone', pct });
  },
  previewCompleted(): void {
    once('PreviewCompleted', () => track('PreviewCompleted'));
    internal({ event: 'preview_completed' });
  },
  paywallViewed(): void {
    once('PaywallViewed', () => track('PaywallViewed'));
    internal({ event: 'paywall_viewed' });
  },
  lockedModuleClicked(moduleId: string): void {
    track('LockedModuleClicked', { module: moduleId });
    internal({ event: 'locked_module_clicked', module: moduleId });
  },
  unlockButtonClicked(origin: string): void {
    track('UnlockButtonClicked', { origin });
    track('InitiateCheckout', { content_name: 'metodo_rnf_10' });
    internal({ event: 'unlock_button_clicked', origin });
  },
};
