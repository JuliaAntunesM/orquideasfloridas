import type { ResultData } from '../types/quiz';

/**
 * Os cinco templates principais de resultado, um por prioridade de
 * aprendizado. O resultGenerator combina estes dados com o perfil
 * individual para produzir o resultado final personalizado.
 */

export interface ResultTemplate {
  templateId: ResultData['templateId'];
  profileSlug: string;
  headline: string;
  baseText: string;
  trail: string[];
  cta: string;
  image: string;
}

export const RESULT_TEMPLATES: Record<ResultData['templateId'], ResultTemplate> = {
  floracao: {
    templateId: 'floracao',
    profileSlug: 'floracao',
    headline: 'Descubra o caminho para ver suas orquídeas florescerem novamente!',
    baseText:
      'Pelas suas respostas, seu principal objetivo é voltar a admirar suas orquídeas cheias de flores. Para isso, recomendamos começar compreendendo seus ciclos naturais e avaliando os cuidados atuais.',
    trail: [
      'Entender os ciclos de floração',
      'Avaliar a luminosidade',
      'Aprender sobre rega e nutrição',
      'Conhecer os cuidados após a floração',
      'Preparar suas plantas para os próximos ciclos',
    ],
    cta: 'QUERO MINHAS ORQUÍDEAS FLORIDAS',
    image: 'resultado_floracao',
  },
  manutencao: {
    templateId: 'manutencao',
    profileSlug: 'manutencao',
    headline:
      'Suas orquídeas já estão lindas. Agora descubra como cuidar ainda melhor delas!',
    baseText:
      'Você já conhece a alegria de cultivar orquídeas floridas. Seu plano será direcionado a aprimorar seus cuidados durante a floração e preparar suas plantas para os próximos ciclos.',
    trail: [
      'Cuidados durante a floração',
      'Rega e nutrição adequadas',
      'Cuidados após a queda das flores',
      'Organização da rotina',
      'Preparação para futuras florações',
    ],
    cta: 'QUERO CUIDAR AINDA MELHOR DAS MINHAS ORQUÍDEAS',
    image: 'resultado_manutencao',
  },
  recuperacao: {
    templateId: 'recuperacao',
    profileSlug: 'recuperacao',
    headline:
      'Aprenda a cuidar das orquídeas que você tanto ama antes de desistir delas!',
    baseText:
      'Pelas suas respostas, sua prioridade é compreender melhor os sinais apresentados pelas suas plantas e aprender os cuidados necessários para favorecer sua saúde.',
    trail: [
      'Observar folhas e raízes',
      'Avaliar rega e substratos',
      'Identificar sinais de possíveis problemas',
      'Aprender cuidados de recuperação e prevenção',
      'Preparar plantas saudáveis para futuros ciclos',
    ],
    cta: 'QUERO APRENDER A RECUPERAR MINHAS ORQUÍDEAS',
    image: 'resultado_recuperacao',
  },
  colecao: {
    templateId: 'colecao',
    profileSlug: 'colecao',
    headline:
      'Transforme seu amor por orquídeas em uma coleção ainda mais bonita!',
    baseText:
      'Seu interesse pelas orquídeas vai além dos cuidados básicos. Seu plano será direcionado ao desenvolvimento de conhecimentos sobre variedades, multiplicação e organização do cultivo.',
    trail: [
      'Conhecer diferentes variedades',
      'Escolher os cuidados de cada espécie',
      'Aprender técnicas de multiplicação',
      'Organizar o espaço de cultivo',
      'Desenvolver sua coleção com confiança',
    ],
    cta: 'QUERO DESENVOLVER MINHA COLEÇÃO',
    image: 'resultado_colecao',
  },
  iniciante: {
    templateId: 'iniciante',
    profileSlug: 'iniciante',
    headline:
      'Descubra como começar a cultivar suas primeiras orquídeas com confiança!',
    baseText:
      'Você está iniciando uma jornada de aprendizado. Seu plano será direcionado aos cuidados essenciais para começar de maneira simples e organizada.',
    trail: [
      'Escolher uma orquídea adequada ao ambiente',
      'Identificar plantas saudáveis',
      'Aprender sobre luminosidade e rega',
      'Conhecer vasos e substratos',
      'Criar uma rotina de cuidados',
    ],
    cta: 'QUERO COMEÇAR A CULTIVAR ORQUÍDEAS',
    image: 'resultado_iniciante',
  },
};

/** Orientações gratuitas por dificuldade/problema informado. */
export const FREE_TIPS: Record<string, string> = {
  // floração
  haste_floral:
    'Dica: depois que as flores caem, observe a haste floral — se estiver verde e firme, ela ainda pode produzir novos botões; se estiver secando, pode ser cortada próxima à base.',
  rega_floracao:
    'Dica: durante a floração, mantenha a rega consistente — toque o substrato e regue quando estiver quase seco, evitando encharcar as raízes.',
  adubo_floracao:
    'Dica: enquanto a orquídea está florida, prefira adubações leves e menos frequentes — o excesso pode encurtar a vida das flores.',
  adubo_pos_floracao:
    'Dica: a adubação é mais importante depois que as flores caem, quando a planta se recupera e acumula energia para o próximo ciclo.',
  queda_botoes:
    'Dica: a queda de botões pode estar ligada a mudanças bruscas de ambiente, correntes de ar ou excesso/falta de água — observe o que mudou perto da planta.',
  rega_pos_floracao:
    'Dica: após a floração, mantenha a rega moderada e observe o substrato — a planta entra em fase de recuperação, não de descanso total.',
  inseguranca_pos_floracao:
    'Dica: após a floração, continue observando luz e rega — a orquídea está acumulando energia para o próximo ciclo, não precisa de cuidados drásticos.',
  rotina_pos_floracao:
    'Dica: sua rotina já ajuda! Complemente observando a haste floral e retomando a adubação leve após a queda das flores.',
  avaliar_luz:
    'Dica: orquídeas como a Phalaenopsis gostam de luz indireta e brilhante — folhas verde-escuras demais podem indicar falta de luz.',
  avaliar_rega:
    'Dica: em vez de seguir um calendário fixo, observe o substrato e as raízes — raízes prateadas pedem água; verdes indicam umidade suficiente.',
  avaliar_adubo:
    'Dica: adubos próprios para orquídeas, em doses fracas e regulares, costumam ser mais seguros que receitas concentradas.',
  avaliar_raizes:
    'Dica: raízes saudáveis são firmes e esverdeadas/prateadas; raízes ocas, marrons ou moles merecem atenção.',
  avaliar_ciclos:
    'Dica: a maioria das orquídeas floresce uma ou duas vezes ao ano — respeitar o descanso vegetativo faz parte do cultivo.',
  // recuperação
  folhas_amarelas:
    'Dica: folhas amarelas podem indicar excesso de água, sol direto demais ou o envelhecimento natural da folha mais velha — observe onde o amarelo aparece primeiro.',
  raizes_problemas:
    'Dica: retire a planta do vaso e examine as raízes — remova as partes moles ou ocas com tesoura limpa e avalie se o substrato está envelhecido.',
  pragas:
    'Dica: antes de aplicar produtos, isole a planta e observe com atenção o verso das folhas e os brotos — identificar o invasor é o primeiro passo.',
  enfraquecida_sem_causa:
    'Dica: quando a causa não é clara, comece pelo básico — observe luz, rega, raízes e substrato antes de comprar qualquer produto.',
  // coleção / multiplicação
  mudas_sucesso:
    'Dica: mantenha suas mudas em ambiente úmido e com luz filtrada até que as raízes se desenvolvam bem antes do replantio.',
  mudas_dificuldade:
    'Dica: nem toda orquídea produz keikis — a multiplicação por divisão costuma ser mais confiável em plantas adultas e saudáveis.',
  mudas_iniciante:
    'Dica: a forma mais simples de começar é a divisão de touceiras — espere a planta-mãe estar saudável e com brotos bem formados.',
  mudas_especies:
    'Dica: Phalaenopsis multiplica-se por keikis na haste floral; Dendrobiums e Cattleyas, geralmente, por divisão de touceira.',
  cuidados_variedades:
    'Dica: agrupe suas orquídeas por necessidade de luz — variedades de folhas mais escuras e finas costumam pedir mais sombra.',
  organizar_espaco:
    'Dica: deixe espaço entre os vasos para o ar circular — ventilação é uma das maiores aliadas na prevenção de problemas.',
  vasos_substratos:
    'Dica: vasos transparentes ajudam a observar as raízes das Phalaenopsis — e substrato novo favorece a saúde da planta.',
  multiplicacao:
    'Dica: a melhor época para multiplicar a maioria das orquídeas é logo após a floração ou no início do crescimento vegetativo.',
  variedades_espaco:
    'Dica: comece pelas Phalaenopsis — são generosas, florescem por semanas e se adaptam bem a ambientes internos.',
  conhece_variedades:
    'Dica: mesmo conhecendo suas variedades, revisar as necessidades de cada uma a cada troca de estação evita surpresas.',
  algumas_variedades:
    'Dica: etiquete seus vasos com o nome ou a foto da etiqueta original — isso facilita muito a pesquisa de cuidados depois.',
  nao_identifica_variedades:
    'Dica: fotografe suas orquídeas quando floridas — as flores são a principal pista para identificar a variedade.',
  aprender_variedades:
    'Dica: comece conhecendo as três famílias mais comuns no Brasil — Phalaenopsis, Cattleya e Dendrobium — e suas diferenças de luz e água.',
  // iniciantes
  escolher_especie:
    'Dica: para começar, prefira uma Phalaenopsis com folhas firmes e raízes prateadas — evite plantas com manchas ou folhas murchas.',
  quando_regar:
    'Dica: o erro mais comum de quem começa é regar demais — espere o substrato quase secar e observe a cor das raízes.',
  medo_perder:
    'Dica: orquídeas são mais resistentes do que parecem — o segredo é evitar excesso de água e oferecer luz indireta.',
  gastos:
    'Dica: você não precisa de muitos produtos — vaso adequado, substrato para orquídeas e um adubo equilibrado já são um ótimo começo.',
  decorar_sala:
    'Dica: perto de uma janela com cortina leve é o lugar favorito das Phalaenopsis dentro de casa.',
  decorar_janela:
    'Dica: luz filtrada pela manhã é ideal — evite sol direto da tarde sobre as folhas.',
  decorar_varanda:
    'Dica: em varandas, prefira locais iluminados mas protegidos do sol forte da tarde e de ventos frios.',
  decorar_escolhendo:
    'Dica: observe onde sua casa recebe luz clara sem sol direto — geralmente perto de janelas é o melhor lugar para começar.',
  tranquilidade:
    'Dica: reserve alguns minutos por semana para observar suas plantas — o cultivo de orquídeas recompensa a calma.',
  aprender:
    'Dica: comece com uma única planta e aprenda seus sinais — cada observação é um aprendizado.',
  natureza:
    'Dica: cultivar orquídeas é uma forma deliciosa de trazer a natureza para dentro de casa.',
  satisfacao:
    'Dica: acompanhe o desenvolvimento da sua orquídea com fotos — ver a evolução é parte da alegria do cultivo.',
  cantinho_poucos:
    'Dica: um cantinho com 2 ou 3 orquídeas já transforma o ambiente — comece pequeno e aprenda com cada planta.',
  varanda_cheia:
    'Dica: para uma varanda florida, combine orquídeas que florescem em épocas diferentes — assim sempre haverá flores.',
  jardim_especies:
    'Dica: no jardim, orquídeas podem ser fixadas em troncos de árvores sombreados, como na natureza.',
  orquidario_proprio:
    'Dica: um orquidário simples pode começar com sombrite e prateleiras — o essencial é luz filtrada e boa ventilação.',
};

/** Dica padrão quando o problema não tem texto específico. */
export const DEFAULT_TIP =
  'Dica: mais importante do que qualquer produto é observar suas orquídeas — luz, rega, raízes e folhas contam quase tudo sobre o que elas precisam.';
