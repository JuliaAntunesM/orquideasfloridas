import { useState } from 'react';
import { AULAS } from '../config';

interface Props {
  onClose: () => void;
}

/**
 * Acesso de aluna — placeholder da área de membros.
 *
 * A autenticação real (Supabase) e a validação de compra (webhook do
 * checkout) serão implementadas quando as credenciais estiverem
 * disponíveis. Por ora, orienta a visitante sem prometer acesso.
 */
export function StudentModal({ onClose }: Props) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const submit = () => {
    if (!email.includes('@')) return;
    setSent(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Acesso de aluna"
      className="fixed inset-0 z-40 flex items-end justify-center bg-forest/60 p-4 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[420px] rounded-3xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <h2 className="font-display text-[20px] font-semibold text-forest">
            Área da aluna
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-sage/70 text-forest"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {!sent ? (
          <>
            <p className="mt-3 text-[14px] leading-relaxed text-ink">
              Digite o e-mail usado na compra para receber seu link de acesso.
            </p>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seuemail@exemplo.com"
              className="mt-4 min-h-[52px] w-full rounded-2xl border-2 border-line bg-cream px-4 text-[15px] text-forest outline-none focus:border-orchid"
            />
            <button
              type="button"
              onClick={submit}
              className="mt-3 min-h-[52px] w-full rounded-2xl bg-forest text-[15px] font-bold text-white transition-colors hover:bg-forest/90"
            >
              Receber link de acesso
            </button>
            <p className="mt-3 text-center text-[12px] text-ink">
              Ainda não é aluna? Assista à aula gratuita para conhecer o {AULAS.productName}.
            </p>
          </>
        ) : (
          <>
            <p className="mt-3 text-[15px] leading-relaxed text-forest">
              Se houver uma compra confirmada neste e-mail, você receberá seu
              link de acesso em alguns instantes. Verifique também a caixa de spam.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 min-h-[48px] w-full rounded-2xl bg-forest text-[15px] font-bold text-white"
            >
              Entendi
            </button>
          </>
        )}
      </div>
    </div>
  );
}
