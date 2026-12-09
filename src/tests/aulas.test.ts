import { describe, expect, it, vi } from 'vitest';
import {
  clampSeek,
  maxWatchedPosition,
  previewMilestones,
  watchedSeconds,
  type RangeLike,
} from '../aulas/lib/watch';
import { AULAS, MODULES, buildCheckoutUrl } from '../aulas/config';
import { loadAulasState, saveAulasState } from '../aulas/lib/state';

/** Simula o TimeRanges do <video>. */
function ranges(pairs: [number, number][]): RangeLike {
  return {
    length: pairs.length,
    start: (i) => pairs[i][0],
    end: (i) => pairs[i][1],
  };
}

describe('tempo assistido da prévia', () => {
  it('soma apenas ranges efetivamente reproduzidos', () => {
    expect(watchedSeconds(ranges([[0, 15]]))).toBe(15);
    // 15s assistidos, pausa, depois mais 10s = 25s
    expect(watchedSeconds(ranges([[0, 15], [15, 25]]))).toBe(25);
  });

  it('seek para frente não conta tempo', () => {
    // assistiu 5s e pulou para 50s: só 5s contam
    expect(watchedSeconds(ranges([[0, 5]]))).toBe(5);
  });

  it('pausa/troca de aba não infla o tempo', () => {
    // mesmo range 0-10 mesmo que a aba tenha ficado 1h em pausa
    expect(watchedSeconds(ranges([[0, 10]]))).toBe(10);
  });

  it('limita o seek ao ponto já assistido', () => {
    const played = ranges([[0, 12]]);
    expect(clampSeek(12.2, played)).toBe(12.2); // dentro da tolerância
    expect(clampSeek(40, played)).toBe(12); // travado no máximo assistido
    expect(clampSeek(3, played)).toBe(3); // voltar é permitido
    expect(maxWatchedPosition(played)).toBe(12);
  });

  it('marcos de 25/50/75% da prévia', () => {
    expect(previewMilestones(30)).toEqual([7.5, 15, 22.5]);
  });
});

describe('configuração da plataforma', () => {
  it('tem exatamente 10 módulos com ids e números únicos', () => {
    expect(MODULES).toHaveLength(10);
    expect(new Set(MODULES.map((m) => m.id)).size).toBe(10);
    expect(MODULES.map((m) => m.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    for (const m of MODULES) {
      expect(m.title.length).toBeGreaterThan(5);
      expect(m.image.length).toBeGreaterThan(0);
    }
  });

  it('checkout preserva UTMs e ignora parâmetros irrelevantes', () => {
    const base = AULAS.checkoutUrl;
    expect(buildCheckoutUrl('')).toBe(base);
    const url = buildCheckoutUrl('?utm_source=fb&utm_campaign=aulas&foo=bar');
    expect(url).toContain('utm_source=fb');
    expect(url).toContain('utm_campaign=aulas');
    expect(url).not.toContain('foo=');
  });
});

describe('estado local da prévia', () => {
  it('persiste e recupera previewDone', () => {
    const store = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
      removeItem: (k: string) => void store.delete(k),
      clear: () => store.clear(),
    });
    expect(loadAulasState().previewDone).toBe(false);
    saveAulasState({ previewDone: true });
    expect(loadAulasState().previewDone).toBe(true);
    vi.unstubAllGlobals();
  });
});
