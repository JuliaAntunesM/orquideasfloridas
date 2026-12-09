/**
 * Lógica pura do tempo assistido da prévia — sem DOM, testável.
 *
 * O tempo é medido pelos ranges efetivamente reproduzidos do <video>
 * (`video.played`), não por relógio: tempo pausado, fora da aba ou
 * em buffering nunca conta. Avançar o vídeo também não aumenta o
 * tempo assistido, porque o range ainda não foi reproduzido.
 */

export interface RangeLike {
  length: number;
  start(i: number): number;
  end(i: number): number;
}

/** Soma total de segundos efetivamente reproduzidos. */
export function watchedSeconds(played: RangeLike): number {
  let total = 0;
  for (let i = 0; i < played.length; i++) {
    total += played.end(i) - played.start(i);
  }
  return total;
}

/** Maior posição já reproduzida — limite permitido para seek. */
export function maxWatchedPosition(played: RangeLike): number {
  let max = 0;
  for (let i = 0; i < played.length; i++) {
    max = Math.max(max, played.end(i));
  }
  return max;
}

/** Marcos de progresso da prévia (25%, 50%, 75%) em segundos. */
export function previewMilestones(previewSeconds: number): number[] {
  return [0.25, 0.5, 0.75].map((f) => previewSeconds * f);
}

/** Posição de seek válida: nunca além do já assistido (com tolerância). */
export function clampSeek(target: number, played: RangeLike, tolerance = 0.6): number {
  const max = maxWatchedPosition(played);
  return target > max + tolerance ? max : target;
}
