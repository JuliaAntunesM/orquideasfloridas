import { imageAlt, imageSrc } from '../data/imageManifest';
import type { QuizProfile } from '../types/quiz';
import { StickyCTA } from './StickyCTA';

interface Props {
  profile: QuizProfile;
  onContinue: () => void;
}

const PILLARS = [
  {
    key: 'R',
    name: 'Recuperar',
    text: 'Aprenda a observar folhas, raízes e substratos, identificar possíveis problemas de cultivo e conhecer os cuidados de recuperação e prevenção.',
    image: 'maos_raizes',
  },
  {
    key: 'N',
    name: 'Nutrir',
    text: 'Aprenda sobre rega, luminosidade, adubação, vasos e condições necessárias para o desenvolvimento saudável.',
    image: 'regando',
  },
  {
    key: 'F',
    name: 'Florescer',
    text: 'Aprenda os cuidados que favorecem novas florações, respeitando os ciclos naturais de cada variedade.',
    image: 'flores_abundantes',
  },
] as const;

/** Apresentação do Método RNF — três pilares com destaque da prioridade. */
export function RNFMethod({ profile, onContinue }: Props) {
  const highlight =
    profile.learningPriority === 'recuperacao'
      ? 'R'
      : profile.learningPriority === 'floracao'
        ? 'F'
        : profile.learningPriority === 'manutencao'
          ? 'N'
          : undefined;

  return (
    <div className="screen-enter">
      <p className="text-center text-[13px] font-semibold uppercase tracking-[0.2em] text-orchid">
        Método RNF
      </p>
      <h1 className="mt-1.5 text-center font-display text-[24px] sm:text-[28px] font-semibold leading-tight text-forest">
        Conheça o caminho para cuidar das orquídeas que você tanto ama.
      </h1>
      <p className="mt-1.5 text-center text-[15px] text-ink">
        Uma sequência organizada de aprendizado baseada em três pilares.
      </p>

      <div className="mt-4 flex flex-col gap-3">
        {PILLARS.map((p) => {
          return (
            <div
              key={p.key}
              className={`flex gap-3 rounded-2xl border-2 bg-white p-3 transition-all ${
                highlight === p.key ? 'border-orchid shadow-md' : 'border-line'
              }`}
            >
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-sage">
                <img src={imageSrc(p.image)} alt={imageAlt(p.image)} className="h-full w-full object-cover" loading="lazy" />
              </div>
              <div>
                <h2 className="flex items-center gap-2 text-[16px] font-semibold text-forest">
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-[13px] font-bold text-white ${
                      highlight === p.key ? 'bg-orchid' : 'bg-moss'
                    }`}
                    aria-hidden="true"
                  >
                    {p.key}
                  </span>
                  {p.name}
                  {highlight === p.key && (
                    <span className="rounded-full bg-blush/40 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-orchid">
                      seu foco
                    </span>
                  )}
                </h2>
                <p className="mt-0.5 text-[13px] leading-relaxed text-ink">{p.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-4 text-center font-display text-[16px] italic text-forest">
        Mais conhecimento. Menos tentativas. Mais confiança nos seus cuidados.
      </p>

      <StickyCTA label="QUERO CONHECER MEU PLANO" onClick={onContinue} />
    </div>
  );
}
