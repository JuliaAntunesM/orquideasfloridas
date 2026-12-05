/**
 * Tipos centrais do motor do quiz Orquídeas Floridas.
 *
 * O quiz é um grafo orientado a dados: cada nó (QuizNode) é uma tela,
 * e as alternativas (QuizOption) definem efeitos sobre o perfil e a
 * próxima etapa. Nenhuma lógica de navegação compara textos exibidos.
 */

// ---------------------------------------------------------------------------
// Condições e prioridades semânticas
// ---------------------------------------------------------------------------

/** Situação real das plantas da visitante (pergunta 1). */
export type InitialCondition =
  | 'floridas'
  | 'sem_flores'
  | 'enfraquecidas'
  | 'mista'
  | 'iniciante';

/** Prioridade de aprendizado final (pode divergir da condição inicial). */
export type LearningPriority =
  | 'floracao'
  | 'manutencao'
  | 'recuperacao'
  | 'colecao'
  | 'iniciante';

/** Categoria do objetivo visual (pergunta 9) — define a variante da pergunta 10. */
export type GoalCategory =
  | 'flores'
  | 'saude'
  | 'colecao'
  | 'hobby'
  | 'manutencao';

/** Objeção principal (pergunta 11). */
export type MainObjection =
  | 'info_confusa'
  | 'pouca_experiencia'
  | 'gastos'
  | 'falta_tempo'
  | 'tecnologia'
  | 'aprofundar';

// ---------------------------------------------------------------------------
// Perfil derivado das respostas
// ---------------------------------------------------------------------------

/**
 * Perfil da visitante. É sempre DERIVADO das respostas válidas no caminho
 * atual — nunca armazenado de forma independente — para que voltar e mudar
 * uma resposta descarte automaticamente informações incompatíveis.
 */
export interface QuizProfile {
  initialCondition?: InitialCondition;
  learningPriority?: LearningPriority;
  /** Problema específico observado (ex.: folhas amarelas, raízes, pragas). */
  specificProblem?: string;
  /** Há quanto tempo as orquídeas estão sem flores. */
  floweringInterval?: string;
  /** O que já foi tentado (multi-select vira lista). */
  previousAttempts?: string[];
  /** O que deseja melhorar (jornadas A/D/E — resposta da pergunta 2). */
  desiredImprovement?: string;
  experienceLevel?: string;
  orchidQuantity?: string;
  cultivationEnvironment?: string;
  environmentDetails?: string;
  /** Rotina de cuidados investigada na pergunta 8. */
  careRoutine?: string;
  /** Objetivo visual escolhido na pergunta 9. */
  visualGoal?: string;
  /** Categoria do objetivo visual — roteia a pergunta 10. */
  goalCategory?: GoalCategory;
  /** Motivação emocional (pergunta 10). */
  emotionalGoal?: string;
  mainObjection?: MainObjection;
  /** Formato de aprendizado preferido (pergunta 12). */
  learningFormat?: string;
  /** Rotina de estudo preferida (pergunta 12, variante tempo). */
  studyRoutine?: string;
  /** Assunto preferido (pergunta 12, variantes economia/aprofundamento). */
  preferredTopic?: string;
  /** Prontidão de compra (pergunta 13). */
  purchaseReadiness?: string;
  /** Tema investigado na pergunta 3 — usado para variar a pergunta 8. */
  q3Topic?: string;
  /** Campanha de entrada (?origem=). */
  entryCampaign?: string;
}

/** Efeitos aplicados ao perfil quando uma alternativa é escolhida. */
export type ProfileEffects = Partial<QuizProfile>;

// ---------------------------------------------------------------------------
// Resolução de navegação
// ---------------------------------------------------------------------------

/** Condição simples e serializável sobre o perfil derivado. */
export interface ProfileCondition {
  field: keyof QuizProfile;
  equals?: string;
  in?: string[];
}

export interface NextCase {
  /** Uma condição ou uma lista (todas devem ser satisfeitas — AND). */
  when: ProfileCondition | ProfileCondition[];
  goto: string;
}

/**
 * Destino de navegação:
 * - string: próximo nó fixo;
 * - cases: primeira condição satisfeita vence; `default` é obrigatório.
 */
export type NextRef =
  | string
  | { cases: NextCase[]; default: string };

// ---------------------------------------------------------------------------
// Nós e alternativas
// ---------------------------------------------------------------------------

export type NodeType =
  | 'visual' // grade de imagens, seleção única, avanço automático
  | 'text' // alternativas verticais, seleção única, avanço automático
  | 'multi' // múltipla escolha com botão Continuar
  | 'educational' // tela intermediária (não conta como pergunta)
  | 'profile' // revelação intermediária do perfil
  | 'timeline' // linha do tempo de aprendizado
  | 'method' // apresentação do Método RNF
  | 'transition'; // construção do plano

/** Texto que pode variar conforme a condição inicial ou prioridade. */
export type DynamicText =
  | string
  | {
      default: string;
      byCondition?: Partial<Record<InitialCondition, string>>;
      byPriority?: Partial<Record<LearningPriority, string>>;
    };

export interface QuizOption {
  /** ID estável, independente do texto exibido. */
  id: string;
  label: string;
  /** Chave do manifesto de imagens (opcional). */
  image?: string;
  /** Efeitos aplicados ao perfil ao selecionar. */
  effects?: ProfileEffects;
  /** Destino específico desta alternativa (sobrescreve `next` do nó). */
  next?: NextRef;
  /** Alternativa exclusiva em múltipla escolha (desmarca as demais). */
  exclusive?: boolean;
}

export interface QuizNode {
  /** ID único e estável do nó. */
  id: string;
  /** Etapa semântica (ex.: 'condicao_inicial', 'experiencia'). */
  phase: string;
  type: NodeType;
  title?: DynamicText;
  subtitle?: DynamicText;
  options?: QuizOption[];
  /** Destino padrão quando a alternativa não define `next`. */
  next?: NextRef;
  /** Texto do botão para telas não respondidas. */
  ctaLabel?: string;
  /** Chave de imagem principal para telas educativas. */
  image?: string;
  /**
   * Conteúdo dinâmico por prioridade de aprendizado, usado em telas
   * intermediárias que se adaptam ao perfil (ex.: tela da jornada D).
   */
  byPriority?: Partial<
    Record<LearningPriority, { title: string; text: string; image?: string }>
  >;
  /** Texto do corpo para telas educativas/transition. */
  body?: DynamicText;
  /** Lista de tarefas exibidas na tela de transição. */
  tasks?: string[];
  /**
   * Em nós 'multi', campo do perfil que recebe a LISTA de IDs das
   * alternativas selecionadas (ex.: previousAttempts).
   */
  multiField?: keyof QuizProfile;
  /**
   * Layout de perguntas visuais:
   * - 'grid_plus': primeiras 4 alternativas em grade 2x2 e as demais
   *   em largura total (padrão da pergunta 1);
   * - 'grid': todas em grade 2 colunas.
   */
  layout?: 'grid' | 'grid_plus';
}

// ---------------------------------------------------------------------------
// Estado persistido do quiz
// ---------------------------------------------------------------------------

/** Resposta registrada para um nó. */
export interface NodeAnswer {
  nodeId: string;
  /** IDs das alternativas escolhidas (sempre lista, mesmo em seleção única). */
  optionIds: string[];
  answeredAt: number;
}

export interface QuizState {
  /** Versão do esquema do quiz — invalida sessões antigas. */
  version: number;
  /** Caminho de nós visitados, em ordem. A verdade principal. */
  path: string[];
  /** Respostas por nó. */
  answers: Record<string, NodeAnswer>;
  /** Quiz concluído (resultado disponível). */
  completed: boolean;
  /** Parâmetros UTM preservados da entrada. */
  utmParameters: Record<string, string>;
  /** Campanha de origem (?origem=). */
  entryCampaign?: string;
  /** Timestamp de início. */
  startedAt: number;
}

// ---------------------------------------------------------------------------
// Resultado gerado
// ---------------------------------------------------------------------------

export interface ResultData {
  /** Template principal (1-5) derivado da prioridade de aprendizado. */
  templateId: 'floracao' | 'manutencao' | 'recuperacao' | 'colecao' | 'iniciante';
  headline: string;
  baseText: string;
  /** Resumo estruturado da situação informada. */
  profileSummary: { label: string; value: string; icon: string }[];
  /** Orientação gratuita relacionada à dificuldade informada. */
  freeTip: string;
  /** Trilha recomendada de aprendizado. */
  trail: string[];
  /** Argumento de quebra da objeção informada. */
  objectionArgument: string;
  /** Frases de personalização adicional (experiência, quantidade etc.). */
  personalNotes: string[];
  /** Imagem principal do resultado (chave do manifesto). */
  image: string;
  cta: string;
  /** Slug do perfil para a URL da oferta. */
  profileSlug: string;
}
