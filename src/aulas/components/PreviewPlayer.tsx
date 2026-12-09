import { useRef, useState } from 'react';
import { AULAS } from '../config';
import { aulasAnalytics } from '../analytics';
import { clampSeek, watchedSeconds } from '../lib/watch';
import { imageAlt, imageSrc } from '../../data/imageManifest';

interface Props {
  previewDone: boolean;
  checkoutUrl: string;
  onDone: () => void;
}

const MILESTONES: [number, 25 | 50 | 75][] = [
  [AULAS.previewSeconds * 0.25, 25],
  [AULAS.previewSeconds * 0.5, 50],
  [AULAS.previewSeconds * 0.75, 75],
];

function fmt(s: number): string {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, '0')}`;
}

/**
 * Videoaula de prévia com bloqueio real aos 30s.
 *
 * O tempo é medido pelos ranges efetivamente reproduzidos (video.played):
 * pausar, sair da aba ou buffering não contam, e avançar o seek não
 * adianta — o range precisa ter sido tocado. A velocidade fica presa
 * em 1x e o seek não passa do ponto já assistido.
 */
export function PreviewPlayer({ previewDone, checkoutUrl, onDone }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [watched, setWatched] = useState(0);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoError, setVideoError] = useState(false);
  const firedRef = useRef(new Set<number>());

  const v = () => videoRef.current;
  // O bloqueio acontece no que vier primeiro: o fim do vídeo ou o
  // limite de prévia configurado (30s no spec).
  const limit = duration > 0 ? Math.min(AULAS.previewSeconds, duration) : AULAS.previewSeconds;
  const progress = Math.min(1, watched / limit);

  const handlePlay = async () => {
    const video = v();
    if (!video || previewDone) return;
    try {
      await video.play();
      if (!started) {
        setStarted(true);
        aulasAnalytics.previewStarted();
      }
      setPlaying(true);
    } catch {
      /* play bloqueado pelo navegador — mantém a tela de play */
    }
  };

  const handlePause = () => {
    v()?.pause();
    setPlaying(false);
  };

  const handleTimeUpdate = () => {
    const video = v();
    if (!video) return;
    const w = watchedSeconds(video.played);
    setWatched(w);
    setPosition(video.currentTime);
    for (const [mark, pct] of MILESTONES) {
      if (w >= mark && !firedRef.current.has(pct)) {
        firedRef.current.add(pct);
        aulasAnalytics.previewMilestone(pct);
      }
    }
    if (w >= limit && !previewDone) {
      video.pause();
      setPlaying(false);
      onDone();
    }
  };

  const handleEnded = () => {
    if (!previewDone) {
      setPlaying(false);
      onDone();
    }
  };

  const handleLoadedMetadata = () => {
    const video = v();
    if (video && Number.isFinite(video.duration)) setDuration(video.duration);
  };

  const handleSeeking = () => {
    const video = v();
    if (!video || previewDone) return;
    const clamped = clampSeek(video.currentTime, video.played);
    if (clamped !== video.currentTime) video.currentTime = clamped;
  };

  const handleRateChange = () => {
    const video = v();
    if (video && video.playbackRate !== 1) video.playbackRate = 1;
  };

  const toggleMute = () => {
    const video = v();
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const poster = imageSrc('capaaula');

  return (
    <div className="mx-auto w-full max-w-[520px]">
      <div
        id="aula-gratuita"
        className={`relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-forest shadow-lg scroll-mt-4 ${!started && !previewDone && !videoError ? 'cta-pulse' : ''}`}
      >
        {/* Player real — sem controls nativos: o scrub permitiria pular os 30s */}
        <video
          ref={videoRef}
          src={AULAS.videos.preview}
          poster={poster}
          playsInline
          preload="metadata"
          className={`h-full w-full object-cover ${started && !videoError ? '' : 'invisible absolute'}`}
          onTimeUpdate={handleTimeUpdate}
          onSeeking={handleSeeking}
          onRateChange={handleRateChange}
          onEnded={handleEnded}
          onLoadedMetadata={handleLoadedMetadata}
          onPause={() => setPlaying(false)}
          onPlay={() => setPlaying(true)}
          onError={() => setVideoError(true)}
        >
          <track kind="captions" srcLang="pt" label="Português" src="/assets/videos/aula-gratuita.vtt" default />
        </video>

        {/* Capa antes do play (ou se o vídeo ainda não existir) */}
        {(!started || videoError) && !previewDone && (
          <div className="absolute inset-0">
            <img src={poster} alt={imageAlt('capaaula')} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-forest/35" />

            <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-forest">
              Prévia gratuita
            </span>

            {!videoError ? (
              <button
                type="button"
                onClick={handlePlay}
                aria-label="Assistir à aula gratuita"
                className="absolute inset-0 flex items-center justify-center"
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/95 shadow-xl transition-transform hover:scale-105">
                  <svg viewBox="0 0 24 24" className="ml-1 h-9 w-9 text-orchid" fill="currentColor" aria-hidden="true">
                    <path d="M8 5.5v13l11-6.5-11-6.5z" />
                  </svg>
                </span>
              </button>
            ) : (
              <p className="absolute inset-x-6 bottom-6 rounded-xl bg-white/90 px-4 py-2.5 text-center text-[13px] font-medium text-forest">
                A videoaula está sendo preparada. Enquanto isso, conheça sua jornada de aprendizado abaixo.
              </p>
            )}
          </div>
        )}

        {/* Controles custom: play/pausa, mudo e progresso — sem barra de seek */}
        {started && !videoError && !previewDone && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2.5 pt-8">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/25">
              <div
                className="h-full rounded-full bg-orchid transition-[width] duration-300"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
            <div className="mt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={playing ? handlePause : handlePlay}
                aria-label={playing ? 'Pausar' : 'Continuar'}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-forest"
              >
                {playing ? (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d="M8 5.5v13l11-6.5-11-6.5z" />
                  </svg>
                )}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? 'Ativar som' : 'Silenciar'}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-forest"
              >
                {muted ? (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11 5L6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14" />
                  </svg>
                )}
              </button>
              <span className="ml-auto text-[12px] font-semibold tabular-nums text-white">
                {fmt(position)} / {fmt(limit)}
              </span>
            </div>
          </div>
        )}

        {/* Bloqueio: vídeo pausado ao fundo, desfocado, com cadeado */}
        {previewDone && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-forest/70 backdrop-blur-sm">
            <img src={poster} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-25" />
            <div className="relative flex flex-col items-center px-5 text-center">
              <span className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-white/15 shadow-lg lock-sway">
                <svg viewBox="0 0 24 24" className="h-8 w-8 text-amber-300" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="4" y="11" width="16" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
              </span>
              <p className="mt-3 font-display text-[19px] font-semibold leading-tight text-white">
                Você chegou à parte exclusiva da entrevista!
              </p>
              <p className="mt-1 text-[13px] text-white/85">
                Para assistir à entrevista completa, clique no link abaixo.
              </p>
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => aulasAnalytics.unlockButtonClicked('player-lock')}
                className="cta-pulse mt-4 flex min-h-[48px] items-center justify-center rounded-2xl bg-orchid px-6 text-center text-[15px] font-bold text-white transition-colors hover:bg-orchid/90"
              >
                DESBLOQUEAR SEGREDO COMPLETO
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
