import { useState } from 'react';
import { getConsent, setConsent } from '../services/metaPixel';

/**
 * Banner de consentimento discreto. O quiz funciona normalmente
 * independente da escolha — só o tracking publicitário depende dela.
 */
export function ConsentBanner() {
  const [status, setStatus] = useState(getConsent());
  if (status !== 'unset') return null;

  const choose = (v: 'granted' | 'denied') => {
    setConsent(v);
    setStatus(v);
  };

  return (
    <div
      role="dialog"
      aria-label="Preferências de cookies"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/97 px-4 py-4 shadow-lg"
    >
      <div className="mx-auto flex max-w-[520px] flex-col gap-3">
        <p className="text-[13px] leading-relaxed text-ink">
          Usamos cookies para lembrar seu progresso e, se você permitir, para
          medir a eficácia dos nossos anúncios. Você pode responder o quiz
          normalmente mesmo sem permitir.
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => choose('denied')}
            className="min-h-[44px] flex-1 rounded-xl border-2 border-line px-4 text-[14px] font-medium text-forest"
          >
            Apenas essenciais
          </button>
          <button
            type="button"
            onClick={() => choose('granted')}
            className="min-h-[44px] flex-1 rounded-xl bg-forest px-4 text-[14px] font-semibold text-white"
          >
            Permitir
          </button>
        </div>
      </div>
    </div>
  );
}
