import { Link } from 'react-router-dom';
import { BRAND } from '../config/brand';

export function Footer() {
  return (
    <footer className="border-t border-line bg-cream px-4 py-6">
      <div className="mx-auto flex max-w-[520px] flex-col items-center gap-2 text-center">
        <p className="text-[12px] text-ink">
          © {new Date().getFullYear()} {BRAND.name}
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[12px] text-ink">
          <Link to="/privacidade" className="underline-offset-2 hover:underline">
            Política de Privacidade
          </Link>
          <Link to="/termos" className="underline-offset-2 hover:underline">
            Termos de Uso
          </Link>
          <a href="mailto:contato@orquideasfloridas.com.br" className="underline-offset-2 hover:underline">
            Contato
          </a>
        </nav>
      </div>
    </footer>
  );
}
