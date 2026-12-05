import { imageAlt, imageSrc } from '../data/imageManifest';
import type { EducationalContent } from '../data/educationalMessages';

interface Props {
  content: EducationalContent;
  ctaLabel: string;
  objectionText?: string;
  onContinue: () => void;
}

/** Tela educativa: headline emocional + imagem + texto + CTA. */
export function EducationalScreen({ content, ctaLabel, objectionText, onContinue }: Props) {
  return (
    <div className="screen-enter text-center">
      <h1 className="font-display text-[26px] sm:text-[32px] font-semibold leading-tight text-forest">
        {content.title}
      </h1>

      {content.image && (
        <div className="mx-auto mt-6 aspect-[4/3] w-full max-w-[420px] overflow-hidden rounded-2xl bg-sage shadow-sm">
          <img
            src={imageSrc(content.image)}
            alt={imageAlt(content.image)}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      )}

      {content.text && (
        <p className="mx-auto mt-5 max-w-[440px] text-[16px] leading-relaxed text-ink">
          {content.text}
        </p>
      )}

      {objectionText && (
        <p className="mx-auto mt-4 max-w-[440px] rounded-2xl border border-line bg-white px-5 py-4 text-[16px] leading-relaxed text-forest shadow-sm">
          {objectionText}
        </p>
      )}

      <button
        type="button"
        onClick={onContinue}
        className="mt-7 min-h-[52px] w-full max-w-[420px] rounded-2xl bg-forest px-6 text-[17px] font-semibold text-white transition-colors hover:bg-forest/90"
      >
        {ctaLabel}
      </button>
    </div>
  );
}
