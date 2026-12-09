import { MODULES, type ModuleDef } from '../config';
import { imageAlt, imageSrc } from '../../data/imageManifest';

interface Props {
  unlocked: boolean;
  onLockedClick: (module: ModuleDef) => void;
}

function LockIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

/**
 * Vitrine dos módulos. Cadeado grande centralizado (~30% da altura do
 * banner) sobre a foto desfocada — o bloqueio é visualmente dominante,
 * mas a fotografia continua apetitosa ao fundo.
 */
export function ModulesGrid({ unlocked, onLockedClick }: Props) {
  return (
    <section aria-label="Módulos do método" className="mt-8">
      <h2 className="text-center font-display text-[20px] font-semibold text-forest">
        Sua jornada para ter orquídeas cada vez mais bonitas e saudáveis
      </h2>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
        {MODULES.map((mod) => (
          <button
            key={mod.id}
            type="button"
            onClick={() => !unlocked && onLockedClick(mod)}
            className="group overflow-hidden rounded-2xl border border-line bg-white text-left shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-sage">
              <img
                src={imageSrc(mod.image)}
                alt={imageAlt(mod.image)}
                loading="lazy"
                className={`h-full w-full object-cover ${unlocked ? '' : 'scale-105 blur-[2px]'}`}
              />
              {!unlocked && (
                <>
                  <div className="absolute inset-0 bg-forest/45" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="flex h-[30%] aspect-square min-h-[44px] items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:scale-110 group-active:scale-95">
                      <LockIcon className="h-[60%] w-[60%] text-white" />
                    </span>
                    <span className="mt-1.5 text-[10px] font-bold uppercase tracking-widest text-white/90">
                      Conteúdo bloqueado
                    </span>
                  </div>
                </>
              )}
              <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-forest">
                {String(mod.number).padStart(2, '0')}
              </span>
            </div>
            <div className="p-3">
              <h3 className="text-[13px] font-semibold leading-snug text-forest">
                {mod.title}
              </h3>
              <p className="mt-1 text-[11px] leading-snug text-ink">{mod.description}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
