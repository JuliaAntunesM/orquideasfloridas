import type { MouseEventHandler } from 'react';

type Props = {
  label: string;
  /** Roxo (oferta) em vez de verde. */
  accent?: boolean;
  /** Adiciona a animação de pulso nos botões. */
  pulsing?: boolean;
} & (
  | { href: string; onClick?: MouseEventHandler<HTMLAnchorElement> }
  | { href?: undefined; onClick: MouseEventHandler<HTMLButtonElement> }
);

/**
 * CTA fixo no rodapé para telas de texto (educativas, perfil, timeline,
 * método, resultado, vendas). O conteúdo pode rolar por baixo; o botão
 * fica sempre visível. Com `href`, renderiza link (navegação ou âncora
 * de rolagem suave, ex.: "#planos"). O spacer garante que o final do
 * conteúdo não fique escondido atrás da barra.
 */
export function StickyCTA(props: Props) {
  const cls = `mx-auto flex min-h-[52px] w-full max-w-[520px] items-center justify-center rounded-2xl px-6 text-center text-[16px] font-semibold text-white transition-colors ${
    props.accent ? 'bg-orchid hover:bg-orchid/90' : 'bg-forest hover:bg-forest/90'
  } ${props.pulsing ? 'cta-pulse' : ''}`;
  return (
    <>
      <div className="h-[92px]" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-cream/95 px-4 py-3 backdrop-blur-sm">
        {props.href !== undefined ? (
          <a href={props.href} onClick={props.onClick} className={cls}>
            {props.label}
          </a>
        ) : (
          <button type="button" onClick={props.onClick} className={cls}>
            {props.label}
          </button>
        )}
      </div>
    </>
  );
}
