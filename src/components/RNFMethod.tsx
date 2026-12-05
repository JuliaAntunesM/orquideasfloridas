import { imageAlt, imageSrc } from '../data/imageManifest';
import type { QuizProfile } from '../types/quiz';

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
      <p className="text-center text-[14px] font-semibold uppercase tracking-[0.2em] text-orchid">
        Método RNF
      </p>
      <h1 className="mt-2 text-center font-display text-[26px] sm:text-[30px] font-semibold leading-tight text-forest">
        Conheça o caminho para cuidar das orquídeas que você tanto ama.
      </h1>
      <p className="mt-2 text-center text-[16px] text-ink">
        Uma sequência organizada de aprendizado baseada em três pilares.
      </p>

      <div className="mt-6 flex flex-col gap-4">
        {PILLARS.map((p) => {
          return (
            <div
              key={p.key}
              className={`flex gap-4 rounded-2xl border-2 bg-white p-4 transition-all ${
                highlight === p.key ? 'border-orchid shadow-md' : 'border-line'
              }`}
            >
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-sage">
                <img src={imageSrc(p.image)} alt={imageAlt(p.image)} className="h-full w-full object-cover" loading="lazy" />
              </div>
              <div>
                <h2 className="flex items-center gap-2 text-[17px] font-semibold text-forest">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-[14px] font-bold text-white ${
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
                <p className="mt-1 text-[14px] leading-relaxed text-ink">{p.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-6 text-center font-display text-[18px] italic text-forest">
        Mais conhecimento. Menos tentativas. Mais confiança nos seus cuidados.
      </p>

      <button
        type="button"
        onClick={onContinue}
        className="mt-6 min-h-[52px] w-full rounded-2xl bg-forest px-6 text-[17px] font-semibold text-white transition-colors hover:bg-forest/90"
      >
        QUERO CONHECER MEU PLANO
      </button>
    </div>
  );
}
