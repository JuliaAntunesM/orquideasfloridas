import { imageAlt, imageSrc } from '../../data/imageManifest';

interface Props {
  lessonsDone: number;
  lessonsTotal: number;
}

/** Banner de boas-vindas + barra de progresso da jornada. */
export function HeroBanner({ lessonsDone, lessonsTotal }: Props) {
  const pct = Math.round((lessonsDone / lessonsTotal) * 100);
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={imageSrc('orquidario')}
          alt={imageAlt('orquidario')}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest/70 via-forest/55 to-cream" />
      </div>

      <div className="relative mx-auto w-full max-w-[520px] px-4 pb-6 pt-10 text-center sm:max-w-[720px]">
        <span className="inline-block rounded-full bg-white/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-forest">
          Comece sua experiência gratuita
        </span>
        <h1 className="mt-4 font-display text-[28px] font-bold leading-tight text-white sm:text-[34px]">
          Bem-vinda ao maravilhoso mundo das orquídeas!
        </h1>
        <p className="mx-auto mt-3 max-w-[420px] text-[15px] leading-relaxed text-white/90">
          Descubra como cuidar, recuperar e estimular novas florações nas suas
          orquídeas, mesmo que você esteja começando agora.
        </p>

        <div className="mx-auto mt-6 max-w-[380px] rounded-2xl bg-white/90 px-4 py-3 text-left shadow-sm">
          <div className="flex items-center justify-between text-[12px] font-semibold text-forest">
            <span>Sua jornada de aprendizado</span>
            <span className="tabular-nums">
              {lessonsDone}/{lessonsTotal} aulas
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-sage">
            <div
              className="h-full rounded-full bg-orchid transition-[width] duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
