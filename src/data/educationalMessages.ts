import type { MainObjection, QuizProfile } from '../types/quiz';

/**
 * Textos adaptativos das telas intermediárias.
 * Cada função recebe o perfil derivado e devolve o conteúdo da tela.
 */

export interface EducationalContent {
  title: string;
  text: string;
  image: string;
}

export function interA(profile: QuizProfile): EducationalContent {
  if (profile.learningPriority === 'colecao') {
    return {
      title: 'Vamos cuidar da beleza que você já conquistou!',
      text: 'Imagine desenvolver sua coleção e acompanhar o crescimento de novas orquídeas cultivadas por você. Conhecer as características de cada variedade é um ótimo ponto de partida.',
      image: 'mudinhas',
    };
  }
  if (profile.learningPriority === 'manutencao') {
    return {
      title: 'Vamos cuidar da beleza que você já conquistou!',
      text: 'Ver uma orquídea florida é uma das grandes alegrias de quem ama plantas. Aprender os cuidados adequados durante a floração pode ajudar você a aproveitar essa beleza por mais tempo.',
      image: 'flores_duradouras',
    };
  }
  return {
    title: 'Vamos cuidar da beleza que você já conquistou!',
    text: 'Ver uma orquídea florida é uma das grandes alegrias de quem ama plantas. Aprender os cuidados adequados durante e depois da floração pode ajudar você a aproveitar melhor essa beleza e preparar suas plantas para os próximos ciclos.',
    image: 'nova_haste',
  };
}

export function interB(profile: QuizProfile): EducationalContent {
  if (profile.floweringInterval === 'recente') {
    return {
      title: 'Uma orquídea sem flores ainda pode surpreender você!',
      text: 'O período sem flores faz parte do ciclo natural de uma orquídea. Depois que as flores caem, a planta se recupera e se prepara — e os cuidados certos nessa fase fazem toda a diferença para os próximos ciclos.',
      image: 'nova_haste',
    };
  }
  return {
    title: 'Uma orquídea sem flores ainda pode surpreender você!',
    text: 'Conhecer as necessidades da sua orquídea e ajustar os cuidados com luz, rega, raízes e nutrição pode ajudar a criar condições favoráveis para novas florações. Antes de experimentar novos produtos, vale avaliar as condições de cultivo.',
    image: 'nova_haste',
  };
}

export function interC(): EducationalContent {
  return {
    title: 'Entender sua planta é o primeiro passo para cuidar melhor dela.',
    text: 'Folhas, raízes e substratos podem oferecer pistas importantes sobre a saúde das suas orquídeas. Antes de experimentar vários produtos, vale aprender a reconhecer esses sinais e avaliar as condições de cultivo.',
    image: 'maos_raizes',
  };
}

export function interD(profile: QuizProfile): EducationalContent {
  switch (profile.learningPriority) {
    case 'colecao':
      return {
        title: 'Cada orquídea tem sua própria beleza e necessidades.',
        text: 'Conhecer as características de cada variedade ajuda a organizar os cuidados, escolher melhores condições de cultivo e desenvolver sua coleção com mais confiança.',
        image: 'especies_variedades',
      };
    case 'recuperacao':
      return {
        title: 'Entender suas plantas é o primeiro passo para cuidar melhor delas.',
        text: 'Folhas, raízes e substratos podem oferecer pistas importantes sobre a saúde das orquídeas da sua coleção. Antes de experimentar vários produtos, vale aprender a reconhecer esses sinais.',
        image: 'maos_raizes',
      };
    case 'manutencao':
      return {
        title: 'Vamos cuidar da beleza que você já conquistou!',
        text: 'Aprender os cuidados adequados durante e depois da floração ajuda as orquídeas da sua coleção a se manterem bonitas e preparadas para os próximos ciclos.',
        image: 'flores_duradouras',
      };
    default:
      return {
        title: 'Uma orquídea sem flores ainda pode surpreender você!',
        text: 'Conhecer as necessidades de cada planta da sua coleção e ajustar os cuidados com luz, rega e nutrição pode criar condições favoráveis para novas florações.',
        image: 'nova_haste',
      };
  }
}

export function interE(): EducationalContent {
  return {
    title: 'Você está prestes a descobrir um hobby maravilhoso!',
    text: 'Imagine a alegria de acompanhar o desenvolvimento da sua primeira orquídea. Aprender os cuidados essenciais desde o início pode ajudar você a cultivar com mais segurança, tranquilidade e confiança.',
    image: 'primeira_orquidea',
  };
}

/** Argumento de quebra de objeção (pergunta 11 → tela intermediária e oferta). */
export const OBJECTION_ARGUMENTS: Record<MainObjection, string> = {
  info_confusa:
    'Encontre orientações organizadas em uma sequência de aprendizado, sem precisar procurar informações em dezenas de vídeos diferentes.',
  pouca_experiencia:
    'Aprenda passo a passo, com explicações simples e ilustradas.',
  gastos:
    'Aprenda a escolher os materiais essenciais e evitar compras desnecessárias.',
  falta_tempo:
    'Estude com aulas curtas e materiais de consulta, no seu próprio ritmo.',
  tecnologia:
    'Acesse uma plataforma simples, com conteúdos organizados e fáceis de encontrar.',
  aprofundar:
    'Desenvolva seus conhecimentos sobre variedades, nutrição, multiplicação e cuidados específicos.',
};

export function objectionMessage(): EducationalContent {
  return {
    title: 'Aprender pode ser mais simples do que você imagina.',
    text: '',
    image: 'rotina_cuidados',
  };
}

const EDUCATIONAL: Record<string, (p: QuizProfile) => EducationalContent> = {
  inter_a: interA,
  inter_b: interB,
  inter_c: interC,
  inter_d: interD,
  inter_e: interE,
};

export function getEducationalContent(
  nodeId: string,
  profile: QuizProfile,
): EducationalContent | undefined {
  return EDUCATIONAL[nodeId]?.(profile);
}
