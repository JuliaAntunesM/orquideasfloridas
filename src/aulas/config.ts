/**
 * Configuração central da plataforma de aulas — Método RNF.
 *
 * Tudo que muda com frequência (preço, checkout, módulos, textos,
 * imagens e vídeos) vive aqui, num único lugar.
 */

export const AULAS = {
  productName: 'Método RNF',
  schoolName: 'Minha Escola de Orquídeas',
  price: 'R$ 10,00',
  priceNote: 'Pagamento único. Sem mensalidades.',
  modulesCount: 10,

  /**
   * Checkout externo (Kiwify ou outro provedor).
   * Troque pelo link do produto quando estiver disponível.
   * Os parâmetros UTM da URL da visitante são repassados automaticamente.
   */
  checkoutUrl: 'https://lastlink.com/p/CD0BC5594/checkout-payment/',

  /** Segundos de prévia gratuita antes do bloqueio. */
  previewSeconds: 30,

  videos: {
    /** Prévia pública — será produzida no Google Flow e colocada em
     *  public/assets/videos/aula-gratuita.mp4 */
    preview: '/assets/videos/aula-gratuita.mp4',
    /** Continuação premium — ficará em ambiente privado após a compra. */
    continuation: '/assets/videos/aula-completa.mp4',
  },

  supportEmail: 'contato@orquideasfloridas.com.br',
} as const;

export interface ModuleDef {
  id: string;
  number: number;
  title: string;
  description: string;
  /** Chave de imagem em src/data/images.json */
  image: string;
}

/**
 * Vitrine dos 10 módulos. Edite títulos, descrições e imagens aqui.
 * As imagens apontam para as chaves do manifesto (public/images/).
 */
export const MODULES: ModuleDef[] = [
  {
    id: 'rega',
    number: 1,
    title: 'O segredo da rega perfeita',
    description: 'Aprenda quando, quanto e como regar suas orquídeas.',
    image: 'regando',
  },
  {
    id: 'iluminacao',
    number: 2,
    title: 'A iluminação que estimula a floração',
    description: 'Descubra como posicionar suas orquídeas corretamente.',
    image: 'varanda',
  },
  {
    id: 'poda',
    number: 3,
    title: 'Poda sem medo',
    description: 'Saiba quando e como realizar a poda.',
    image: 'nova_haste',
  },
  {
    id: 'adubacao',
    number: 4,
    title: 'Adubação inteligente',
    description: 'Aprenda como nutrir suas orquídeas adequadamente.',
    image: 'plantas_fortes',
  },
  {
    id: 'vasos',
    number: 5,
    title: 'Vasos e substratos ideais',
    description: 'Descubra como criar o ambiente adequado para as raízes.',
    image: 'maos_raizes',
  },
  {
    id: 'multiplicacao',
    number: 6,
    title: 'Multiplicando suas orquídeas',
    description: 'Aprenda técnicas de produção e desenvolvimento de mudas.',
    image: 'mudinhas',
  },
  {
    id: 'recuperacao',
    number: 7,
    title: 'Recuperação de orquídeas debilitadas',
    description: 'Descubra como identificar problemas e recuperar suas plantas.',
    image: 'recuperada_vida',
  },
  {
    id: 'pragas',
    number: 8,
    title: 'Controle de pragas e doenças',
    description: 'Aprenda a identificar e combater os principais problemas.',
    image: 'pragas',
  },
  {
    id: 'floracao',
    number: 9,
    title: 'Segredos para estimular novas florações',
    description: 'Descubra os cuidados que favorecem novos ciclos de floração.',
    image: 'floridas',
  },
  {
    id: 'rotina',
    number: 10,
    title: 'A rotina definitiva de cuidados',
    description: 'Organize os conhecimentos em uma rotina prática de cultivo.',
    image: 'rotina_cuidados',
  },
];

/**
 * Monta a URL do checkout preservando UTMs e parâmetros de
 * atribuição da URL atual (compatível com Kiwify/LastLink).
 */
export function buildCheckoutUrl(search: string): string {
  const url = AULAS.checkoutUrl;
  const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'src', 'sck'];
  const params = new URLSearchParams(search);
  const kept = utmKeys.filter((k) => params.get(k));
  if (kept.length === 0) return url;
  const qs = kept.map((k) => `${k}=${encodeURIComponent(params.get(k)!)}`).join('&');
  return url + (url.includes('?') ? '&' : '?') + qs;
}
