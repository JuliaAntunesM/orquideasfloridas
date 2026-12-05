import { useState } from 'react';
import { BRAND } from '../config/brand';

/**
 * Logotipo: usa /images/logo.png quando disponível; enquanto não existir,
 * exibe o wordmark tipográfico da marca.
 */
export function Logo({ compact = false }: { compact?: boolean }) {
  const [imgOk, setImgOk] = useState(true);

  if (imgOk) {
    return (
      <img
        src={BRAND.logoPath}
        alt={BRAND.name}
        className={compact ? 'h-8 w-auto' : 'h-10 w-auto'}
        onError={() => setImgOk(false)}
      />
    );
  }

  return (
    <div className="flex items-center gap-2 select-none" aria-label={BRAND.name}>
      <OrchidMark className={compact ? 'h-7 w-7' : 'h-9 w-9'} />
      <span
        className={`font-display font-semibold text-forest ${
          compact ? 'text-lg' : 'text-xl'
        }`}
      >
        Orquídeas <span className="text-orchid italic">Floridas</span>
      </span>
    </div>
  );
}

/** Marca floral temporária até o logo oficial chegar. */
export function OrchidMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <g fill="#B54883">
        <ellipse cx="24" cy="14" rx="5" ry="7" />
        <ellipse cx="14" cy="19" rx="6" ry="4.5" transform="rotate(-30 14 19)" />
        <ellipse cx="34" cy="19" rx="6" ry="4.5" transform="rotate(30 34 19)" />
        <ellipse cx="18" cy="27" rx="4.5" ry="3.5" transform="rotate(15 18 27)" />
        <ellipse cx="30" cy="27" rx="4.5" ry="3.5" transform="rotate(-15 30 27)" />
      </g>
      <ellipse cx="24" cy="22" rx="3" ry="3.6" fill="#E8B8D0" />
      <circle cx="24" cy="22" r="1.4" fill="#254D32" />
      <path d="M24 30 C23 36 23 40 24 44" stroke="#254D32" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M24 38 C18 36 14 38 12 42 C17 43 22 42 24 39 Z" fill="#729267" />
      <path d="M24 38 C30 36 34 38 36 42 C31 43 26 42 24 39 Z" fill="#729267" />
    </svg>
  );
}
