import type {
  GoalCategory,
  InitialCondition,
  LearningPriority,
  QuizProfile,
} from '../types/quiz';

/** Rótulos em pt-BR para os valores semânticos armazenados no perfil. */

export const CONDITION_LABEL: Record<InitialCondition, string> = {
  floridas: 'Orquídeas lindas e floridas',
  sem_flores: 'Orquídeas saudáveis, mas sem flores',
  enfraquecidas: 'Orquídeas enfraquecidas ou com problemas',
  mista: 'Uma coleção com plantas em condições diferentes',
  iniciante: 'Ainda não cultiva — quer começar',
};

export const PRIORITY_LABEL: Record<LearningPriority, string> = {
  floracao: 'Preparação para novas florações',
  manutencao: 'Manutenção e evolução dos cuidados',
  recuperacao: 'Recuperação e fortalecimento',
  colecao: 'Coleção e multiplicação',
  iniciante: 'Primeiros passos no cultivo',
};

const VALUE_LABELS: Record<string, string> = {
  // experiência
  menos_1_ano: 'menos de 1 ano',
  '1_3_anos': 'entre 1 e 3 anos',
  '3_5_anos': 'entre 3 e 5 anos',
  mais_5_anos: 'mais de 5 anos',
  nenhuma: 'nunca cultivou plantas',
  algumas_plantas: 'tem algumas plantas em casa',
  jardinagem_sem_orquideas: 'gosta de jardinagem, sem orquídeas ainda',
  recomecando: 'já cuidou de orquídeas e quer recomeçar',
  // quantidade
  uma: 'apenas 1 orquídea',
  '2_5': 'entre 2 e 5 orquídeas',
  '6_10': 'entre 6 e 10 orquídeas',
  '11_20': 'entre 11 e 20 orquídeas',
  mais_20: 'mais de 20 orquídeas',
  comecar_uma: 'quer começar com 1 orquídea',
  comecar_2_3: 'quer começar com 2 ou 3',
  comecar_variadas: 'quer começar com variedades diferentes',
  comecar_indefinido: 'ainda está decidindo a quantidade',
  // ambiente
  dentro_casa: 'dentro de casa',
  varanda: 'varanda ou sacada',
  quintal: 'quintal ou jardim',
  orquidario: 'orquidário',
  varios: 'vários ambientes',
  // intervalo sem flores
  recente: 'flores caíram recentemente',
  '3_6_meses': 'entre 3 e 6 meses sem flores',
  '6_12_meses': 'entre 6 meses e 1 ano sem flores',
  mais_de_1_ano: 'mais de 1 ano sem flores',
  menos_3_meses: 'menos de 3 meses sem flores',
  mais_6_meses: 'mais de 6 meses sem flores',
  indefinido: 'tempo sem flores indefinido',
  // objetivo da jornada
  duracao_flores: 'fazer as flores durarem mais',
  novas_floracoes: 'preparar para novas florações',
  mudas: 'aprender a fazer mudinhas',
  colecao_maior: 'ter uma coleção mais bonita',
  recuperar: 'recuperar orquídeas enfraquecidas',
  reflorecer: 'ver as orquídeas florescerem de novo',
  manter: 'manter as orquídeas floridas e saudáveis',
  variedades: 'cuidar de diferentes variedades',
  multiplicar: 'multiplicar as plantas',
  primeira_orquidea: 'cultivar a primeira orquídea',
  decorar: 'decorar a casa com flores',
  hobby: 'descobrir um novo hobby',
  colecao_futura: 'construir uma coleção',
  // objetivo visual
  flores_abundantes: 'orquídeas cheias de flores',
  fortes_floracoes: 'plantas fortes para novas florações',
  cantinho_florido: 'um cantinho todo florido',
  variedades_ciclos: 'variedades florescendo em seus ciclos',
  flores_duradouras: 'flores bonitas por mais tempo',
  saudaveis_ciclos: 'plantas saudáveis em todos os ciclos',
  colecao_bonita: 'uma coleção cada vez mais bonita',
  folhas_raizes_saudaveis: 'folhas e raízes saudáveis',
  recuperadas: 'orquídeas recuperadas e cheias de vida',
  rotina_prevencao: 'uma rotina que evite novas perdas',
  diversas_especies: 'diversas espécies e variedades',
  mudinhas: 'mudinhas cultivadas por você',
  varanda_flores: 'uma varanda cheia de flores',
  orquidario_proprio: 'seu próprio orquidário',
  primeira_saudavel: 'sua primeira orquídea saudável',
  varias_em_casa: 'orquídeas bonitas dentro de casa',
  colecao_aos_poucos: 'uma coleção construída aos poucos',
  // motivação emocional
  alegria: 'a alegria de vê-las florescer',
  orgulho: 'o orgulho dos seus cuidados',
  casa_bonita: 'uma casa ainda mais bonita',
  tranquilidade: 'momentos de paz e tranquilidade',
  compartilhar: 'compartilhar flores com pessoas queridas',
  feliz_cuidar: 'cuidar das plantas que ama',
  alivio: 'saber como cuidar melhor delas',
  confianca: 'mais confiança para cultivar',
  admirar_variedades: 'admirar variedades e cores',
  cantinho: 'seu próprio cantinho de flores',
  aprender: 'aprender cada vez mais',
  natureza: 'mais contato com a natureza',
  // rotina de estudo
  minutos_dia: 'alguns minutos por dia',
  '1_2_semana': 'uma ou duas vezes por semana',
  fins_semana: 'nos finais de semana',
  sob_demanda: 'sempre que surgir uma dúvida',
  // formato
  videos: 'videoaulas práticas',
  guias: 'guias ilustrados passo a passo',
  calendarios: 'calendários de cuidados',
  consulta: 'materiais de consulta rápida',
  combinado: 'todos os materiais organizados',
  // assunto preferido
  materiais_essenciais: 'escolher os materiais essenciais',
  adubo_correto: 'utilizar adubos adequadamente',
  evitar_erros: 'evitar erros que prejudicam as plantas',
  aproveitar_recursos: 'aproveitar melhor o que já possui',
  floracao: 'técnicas de floração',
  nutricao: 'nutrição e adubação',
  multiplicacao: 'multiplicação de orquídeas',
  recuperacao: 'recuperação e prevenção',
  // prontidão
  hoje: 'quer começar hoje mesmo',
  proximos_dias: 'quer começar nos próximos dias',
  aguardando_orientacao: 'aguarda uma orientação adequada',
  pesquisando: 'está pesquisando',
};

export function valueLabel(value: string | undefined): string {
  if (!value) return 'não informado';
  return VALUE_LABELS[value] ?? value.replace(/_/g, ' ');
}

export const GOAL_CATEGORY_LABEL: Record<GoalCategory, string> = {
  flores: 'flores',
  saude: 'saúde das plantas',
  colecao: 'coleção',
  hobby: 'novo hobby',
  manutencao: 'manutenção das flores',
};

/** Resumo curto da situação para o card de perfil. */
export function conditionSummary(profile: QuizProfile): string {
  if (!profile.initialCondition) return 'não informado';
  return CONDITION_LABEL[profile.initialCondition];
}
