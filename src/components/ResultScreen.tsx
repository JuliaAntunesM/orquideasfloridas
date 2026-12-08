import type { MouseEvent } from 'react';
import { imageAlt, imageSrc } from '../data/imageManifest';
import { OFFER } from '../config/offer';
import { StickyCTA } from './StickyCTA';
import type { ResultData } from '../types/quiz';

interface Props {
  result: ResultData;
  offerUrl: string;
  onOfferClick: (e: MouseEvent<HTMLAnchorElement>) => void;
}

const ICONS: Record<string, string> = {
  flower: '🌸',
  leaf: '🌿',
  home: '🏡',
  book: '📖',
  pot: '🪴',
  star: '⭐',
};

/** Tela de resultado personalizado. */
export function ResultScreen({ result, offerUrl, onOfferClick }: Props) {
  return (
    <div className="screen-enter">
      <p className="text-center text-[14px] font-semibold uppercase tracking-[0.2em] text-orchid">
        {OFFER.productName}
      </p>
      <h1 className="mt-2 text-center font-display text-[28px] sm:text-[32px] font-semibold leading-tight text-forest">
        {result.headline}
      </h1>

      <div className="mx-auto mt-6 aspect-[4/3] w-full max-w-[440px] overflow-hidden rounded-2xl bg-sage shadow-sm">
        <img
          src={imageSrc(result.image)}
          alt={imageAlt(result.image)}
          className="h-full w-full object-cover"
        />
      </div>

      <p className="mt-5 text-[16px] leading-relaxed text-ink">{result.baseText}</p>

      <div className="mt-5 rounded-2xl border border-line bg-white p-5">
        <h2 className="text-[15px] font-semibold uppercase tracking-wide text-ink">
          Seu resumo
        </h2>
        <ul className="mt-3 flex flex-col gap-2.5">
          {result.profileSummary.map((row) => (
            <li key={row.label} className="flex items-center gap-3 text-[15px]">
              <span aria-hidden="true">{ICONS[row.icon] ?? '•'}</span>
              <span className="text-ink">{row.label}:</span>
              <span className="font-medium text-forest">{row.value}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-4 rounded-2xl bg-sage/70 px-5 py-4 text-[15px] leading-relaxed text-forest">
        {result.freeTip}
      </p>

      <div className="mt-6 rounded-2xl border border-line bg-white p-5">
        <h2 className="font-display text-[20px] font-semibold text-forest">
          Sua trilha de aprendizado
        </h2>
        <ol className="mt-3 flex flex-col gap-2.5">
          {result.trail.map((step, i) => (
            <li key={step} className="flex items-start gap-3 text-[15px] text-forest">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orchid text-[12px] font-bold text-white">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      {result.personalNotes.length > 0 && (
        <ul className="mt-4 flex flex-col gap-2">
          {result.personalNotes.map((note) => (
            <li key={note} className="rounded-xl bg-white px-4 py-3 text-[14px] leading-relaxed text-ink shadow-sm">
              {note}
            </li>
          ))}
        </ul>
      )}

      {result.objectionArgument && (
        <p className="mt-5 rounded-2xl border-2 border-orchid/30 bg-blush/20 px-5 py-4 text-[15px] font-medium leading-relaxed text-forest">
          {result.objectionArgument}
        </p>
      )}

      <p className="mt-6 text-center text-[15px] leading-relaxed text-ink">
        Tudo isso está organizado no <strong className="text-forest">{OFFER.productName}</strong>,
        dentro do Método RNF — videoaulas, guias ilustrados e calendários de cuidados.
      </p>

      <a
        href={offerUrl}
        onClick={onOfferClick}
        className="mt-5 flex min-h-[56px] w-full items-center justify-center rounded-2xl bg-orchid px-6 text-center text-[17px] font-bold text-white shadow-md transition-colors hover:bg-orchid/90"
      >
        {result.cta}
      </a>

      <StickyCTA label={result.cta} href={offerUrl} onClick={onOfferClick} accent pulsing />
    </div>
  );
}
