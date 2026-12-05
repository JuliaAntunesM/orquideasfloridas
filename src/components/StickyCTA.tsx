/**
 * CTA fixo no rodapé para telas de texto (educativas, perfil, timeline,
 * método). O conteúdo pode rolar por baixo; o botão fica sempre visível.
 * O spacer garante que o final do conteúdo não fique escondido atrás da barra.
 */
export function StickyCTA({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <>
      <div className="h-[92px]" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-cream/95 px-4 py-3 backdrop-blur-sm">
        <button
          type="button"
          onClick={onClick}
          className="mx-auto flex min-h-[52px] w-full max-w-[520px] items-center justify-center rounded-2xl bg-forest px-6 text-center text-[16px] font-semibold text-white transition-colors hover:bg-forest/90"
        >
          {label}
        </button>
      </div>
    </>
  );
}
