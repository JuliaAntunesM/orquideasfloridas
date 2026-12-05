import { Logo } from '../components/Logo';
import { Footer } from '../components/Footer';
import { BRAND } from '../config/brand';

/**
 * Páginas legais — placeholders claramente identificados como pendentes
 * de configuração jurídica. Não são textos aprovados.
 */
export function LegalPage({ kind }: { kind: 'privacidade' | 'termos' }) {
  const title = kind === 'privacidade' ? 'Política de Privacidade' : 'Termos de Uso';
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <header className="border-b border-line px-4 py-4">
        <div className="mx-auto max-w-[520px]"><Logo compact /></div>
      </header>
      <main className="mx-auto w-full max-w-[520px] flex-1 px-4 py-10">
        <h1 className="font-display text-[28px] font-semibold text-forest">{title}</h1>
        <div className="mt-4 rounded-2xl border border-line bg-white p-5 text-[15px] leading-relaxed text-ink">
          <p>
            <strong className="text-forest">Documento pendente de configuração.</strong>
          </p>
          <p className="mt-3">
            Este texto precisa ser substituído pela {title.toLowerCase()} oficial
            de {BRAND.name}, elaborada conforme a LGPD (Lei nº 13.709/2018).
          </p>
          <p className="mt-3">
            Enquanto isso: o quiz não solicita nome, e-mail ou telefone; as
            respostas ficam salvas apenas na sessão do seu navegador e são
            apagadas ao fechá-la ou ao reiniciar o quiz.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
