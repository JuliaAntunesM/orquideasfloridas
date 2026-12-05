import { imageAlt, imageSrc } from '../data/imageManifest';
import type { EducationalContent } from '../data/educationalMessages';
import { StickyCTA } from './StickyCTA';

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
      <h1 className="font-display text-[24px] sm:text-[30px] font-semibold leading-tight text-forest">
        {content.title}
      </h1>

      {content.image && (
        <div className="mx-auto mt-4 aspect-[16/9] w-full max-w-[420px] overflow-hidden rounded-2xl bg-sage shadow-sm">
          <img
            src={imageSrc(content.image)}
            alt={imageAlt(content.image)}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      )}

      {content.text && (
        <p className="mx-auto mt-4 max-w-[440px] text-[15px] leading-relaxed text-ink">
          {content.text}
        </p>
      )}

      {objectionText && (
        <p className="mx-auto mt-4 max-w-[440px] rounded-2xl border border-line bg-white px-5 py-4 text-[15px] leading-relaxed text-forest shadow-sm">
          {objectionText}
        </p>
      )}

      <StickyCTA label={ctaLabel} onClick={onContinue} />
    </div>
  );
}
