import { OrchidMark } from '../../components/Logo';
import { AULAS } from '../config';

interface Props {
  onStudent: () => void;
}

/** Cabeçalho da plataforma — sem oferta antes da prévia terminar. */
export function AulasHeader({ onStudent }: Props) {
  return (
    <header className="border-b border-line bg-white/80 px-4 py-3 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-[520px] items-center gap-2.5 sm:max-w-[720px]">
        <OrchidMark className="h-9 w-9" />
        <div className="min-w-0">
          <p className="font-display text-[15px] font-semibold leading-tight text-forest">
            {AULAS.productName}
          </p>
          <p className="text-[11px] font-medium leading-tight text-ink">
            {AULAS.schoolName}
          </p>
        </div>
        <button
          type="button"
          onClick={onStudent}
          className="ml-auto min-h-[40px] shrink-0 rounded-full border-2 border-forest/25 px-4 text-[13px] font-semibold text-forest transition-colors hover:bg-sage/60"
        >
          Já sou aluna
        </button>
      </div>
    </header>
  );
}
