import type { NextRef, QuizNode, QuizOption } from '../types/quiz';

/**
 * Grafo completo do quiz — 13 perguntas respondidas por jornada,
 * intercaladas com telas educativas, perfil, método e transição.
 *
 * Convenções:
 * - qN* = perguntas (contam na barra de progresso);
 * - inter_* / perfil / linha_tempo / objecao_msg / metodo_rnf / construindo
 *   = telas intermediárias (não contam como pergunta).
 *
 * Toda navegação usa IDs estáveis; nenhuma lógica compara textos.
 */

const o = (
  id: string,
  label: string,
  extra?: Partial<QuizOption>,
): QuizOption => ({ id, label, ...extra });

export const QUESTIONS: Record<string, QuizNode> = {};

function node(n: QuizNode): QuizNode {
  QUESTIONS[n.id] = n;
  return n;
}

// ---------------------------------------------------------------------------
// Resolvers compartilhados
// ---------------------------------------------------------------------------

/**
 * Pergunta 8: varia conforme a prioridade de aprendizado e, quando a
 * pergunta 3 já investigou adubação ou rega, usa a variante alternativa
 * para não repetir o mesmo tema.
 */
const resolveQ8: NextRef = {
  cases: [
    {
      when: [
        { field: 'learningPriority', equals: 'floracao' },
        { field: 'q3Topic', equals: 'adubacao' },
      ],
      goto: 'q8f_sinais',
    },
    { when: { field: 'learningPriority', equals: 'floracao' }, goto: 'q8f_adubo' },
    { when: { field: 'learningPriority', equals: 'manutencao' }, goto: 'q8m' },
    { when: { field: 'learningPriority', equals: 'colecao' }, goto: 'q8c' },
    { when: { field: 'learningPriority', equals: 'iniciante' }, goto: 'q8i' },
    {
      when: [
        { field: 'learningPriority', equals: 'recuperacao' },
        { field: 'q3Topic', equals: 'rega' },
      ],
      goto: 'q8r_substrato',
    },
    { when: { field: 'learningPriority', equals: 'recuperacao' }, goto: 'q8r' },
  ],
  default: 'q8f_adubo',
};

const resolveQ9: NextRef = {
  cases: [
    { when: { field: 'learningPriority', equals: 'floracao' }, goto: 'q9f' },
    { when: { field: 'learningPriority', equals: 'manutencao' }, goto: 'q9m' },
    { when: { field: 'learningPriority', equals: 'recuperacao' }, goto: 'q9r' },
    { when: { field: 'learningPriority', equals: 'colecao' }, goto: 'q9c' },
    { when: { field: 'learningPriority', equals: 'iniciante' }, goto: 'q9i' },
  ],
  default: 'q9f',
};

const resolveQ12: NextRef = {
  cases: [
    { when: { field: 'mainObjection', equals: 'falta_tempo' }, goto: 'q12_tempo' },
    { when: { field: 'mainObjection', equals: 'tecnologia' }, goto: 'q12_formato' },
    {
      when: { field: 'mainObjection', in: ['info_confusa', 'pouca_experiencia'] },
      goto: 'q12_aprender',
    },
    { when: { field: 'mainObjection', equals: 'gastos' }, goto: 'q12_economia' },
    { when: { field: 'mainObjection', equals: 'aprofundar' }, goto: 'q12_profundidade' },
  ],
  default: 'q12_aprender',
};

const resolveQ7Orquidario: NextRef = {
  cases: [
    { when: { field: 'initialCondition', equals: 'iniciante' }, goto: 'q7i_orquidario' },
  ],
  default: 'q7_orquidario',
};

// ---------------------------------------------------------------------------
// PERGUNTA 1 — condição inicial (entrada direta, sem botão "começar")
// ---------------------------------------------------------------------------

node({
  id: 'q1',
  phase: 'condicao_inicial',
  type: 'visual',
  layout: 'grid_plus',
  title: 'Como estão suas orquídeas atualmente?',
  options: [
    o('floridas', 'Lindas e floridas', {
      image: 'floridas',
      effects: { initialCondition: 'floridas' },
      next: 'q2a',
    }),
    o('sem_flores', 'Saudáveis, mas sem flores', {
      image: 'sem_flores',
      effects: { initialCondition: 'sem_flores' },
      next: 'q2b',
    }),
    o('enfraquecidas', 'Enfraquecidas ou com problemas', {
      image: 'enfraquecidas',
      effects: { initialCondition: 'enfraquecidas' },
      next: 'q2c',
    }),
    o('mista', 'Tenho algumas floridas e outras com dificuldades', {
      image: 'colecao_mista',
      effects: { initialCondition: 'mista' },
      next: 'q2d',
    }),
    o('iniciante', 'Ainda não cultivo, mas quero começar', {
      image: 'iniciante',
      effects: { initialCondition: 'iniciante' },
      next: 'q2e',
    }),
  ],
});

// ---------------------------------------------------------------------------
// JORNADA A — orquídeas floridas
// ---------------------------------------------------------------------------

node({
  id: 'q2a',
  phase: 'objetivo',
  type: 'text',
  title: 'Que maravilha! O que você gostaria de melhorar nas suas orquídeas?',
  options: [
    o('duracao', 'Fazer minhas flores durarem mais', {
      effects: { desiredImprovement: 'duracao_flores', learningPriority: 'manutencao' },
      next: 'q3a_duracao',
    }),
    o('novas_floracoes', 'Preparar minhas orquídeas para novas florações', {
      effects: { desiredImprovement: 'novas_floracoes', learningPriority: 'floracao' },
      next: 'q3a_floracoes',
    }),
    o('mudas', 'Aprender a fazer novas mudinhas', {
      effects: { desiredImprovement: 'mudas', learningPriority: 'colecao' },
      next: 'q3a_mudas',
    }),
    o('colecao', 'Ter uma coleção ainda mais bonita', {
      effects: { desiredImprovement: 'colecao_maior', learningPriority: 'colecao' },
      next: 'q3a_colecao',
    }),
  ],
});

node({
  id: 'q3a_duracao',
  phase: 'detalhe_jornada',
  type: 'text',
  title: 'Qual cuidado gera mais dúvidas enquanto suas orquídeas estão floridas?',
  next: 'inter_a',
  options: [
    o('quando_regar', 'Saber quando regar', { effects: { specificProblem: 'rega_floracao' } }),
    o('lugar_vaso', 'Escolher o melhor lugar para o vaso', { effects: { specificProblem: 'local_vaso' } }),
    o('adubando', 'Saber se devo continuar adubando', { effects: { specificProblem: 'adubo_floracao' } }),
    o('botoes_caem', 'Entender por que alguns botões ou flores caem', { effects: { specificProblem: 'queda_botoes' } }),
    o('sem_duvidas', 'Não tenho dúvidas específicas, só quero melhorar', { effects: { specificProblem: 'melhorar_geral' } }),
  ],
});

node({
  id: 'q3a_floracoes',
  phase: 'detalhe_jornada',
  type: 'text',
  title: 'Depois que as últimas flores caem, você sabe quais cuidados continuar oferecendo?',
  next: 'inter_a',
  options: [
    o('rotina', 'Sim, mantenho uma rotina de cuidados', { effects: { specificProblem: 'rotina_pos_floracao' } }),
    o('duvidas_haste', 'Tenho dúvidas sobre o que fazer com a haste', { effects: { specificProblem: 'haste_floral' } }),
    o('nao_sei_adubar', 'Não sei quando devo adubar', { effects: { specificProblem: 'adubo_pos_floracao', q3Topic: 'adubacao' } }),
    o('mudar_lugar', 'Não sei se preciso mudar o vaso de lugar', { effects: { specificProblem: 'local_vaso' } }),
    o('insegura', 'Fico insegura sobre o que fazer', { effects: { specificProblem: 'inseguranca_pos_floracao' } }),
  ],
});

node({
  id: 'q3a_mudas',
  phase: 'detalhe_jornada',
  type: 'text',
  title: 'Você já tentou fazer novas mudas de orquídeas?',
  next: 'inter_a',
  options: [
    o('consegui', 'Sim, e consegui algumas', { effects: { specificProblem: 'mudas_sucesso' } }),
    o('sem_resultados', 'Sim, mas não tive bons resultados', { effects: { specificProblem: 'mudas_dificuldade' } }),
    o('nao_sei_fazer', 'Ainda não sei como fazer', { effects: { specificProblem: 'mudas_iniciante' } }),
    o('quais_especies', 'Tenho dúvidas sobre quais espécies posso multiplicar', { effects: { specificProblem: 'mudas_especies' } }),
  ],
});

node({
  id: 'q3a_colecao',
  phase: 'detalhe_jornada',
  type: 'text',
  title: 'Qual é seu maior desafio para ampliar ou melhorar sua coleção?',
  next: 'inter_a',
  options: [
    o('variedades', 'Entender os cuidados de diferentes variedades', { effects: { specificProblem: 'cuidados_variedades' } }),
    o('espaco', 'Organizar o espaço de cultivo', { effects: { specificProblem: 'organizar_espaco' } }),
    o('vasos', 'Escolher vasos e substratos', { effects: { specificProblem: 'vasos_substratos' } }),
    o('multiplicar', 'Aprender a multiplicar minhas plantas', { effects: { specificProblem: 'multiplicacao' } }),
    o('quais_variedades', 'Encontrar variedades adequadas ao meu espaço', { effects: { specificProblem: 'variedades_espaco' } }),
  ],
});

node({
  id: 'inter_a',
  phase: 'conscientizacao',
  type: 'educational',
  ctaLabel: 'CONTINUAR MEU PLANO',
  next: 'q4',
});

// ---------------------------------------------------------------------------
// JORNADA B — orquídeas sem flores
// ---------------------------------------------------------------------------

node({
  id: 'q2b',
  phase: 'objetivo',
  type: 'text',
  title: 'Há quanto tempo suas orquídeas estão sem flores?',
  options: [
    o('recente', 'As últimas flores caíram recentemente', {
      effects: { floweringInterval: 'recente', learningPriority: 'floracao' },
      next: 'q3b_recente',
    }),
    o('3_6', 'Entre 3 e 6 meses', {
      effects: { floweringInterval: '3_6_meses', learningPriority: 'floracao' },
      next: 'q3b_tentativas',
    }),
    o('6_12', 'Entre 6 meses e 1 ano', {
      effects: { floweringInterval: '6_12_meses', learningPriority: 'floracao' },
      next: 'q3b_tentativas',
    }),
    o('mais_1a', 'Mais de 1 ano', {
      effects: { floweringInterval: 'mais_de_1_ano', learningPriority: 'floracao' },
      next: 'q3b_tentativas',
    }),
    o('nao_sei', 'Não sei ao certo', {
      effects: { floweringInterval: 'indefinido', learningPriority: 'floracao' },
      next: 'q3b_avaliacao',
    }),
  ],
});

node({
  id: 'q3b_recente',
  phase: 'detalhe_jornada',
  type: 'text',
  title: 'O que você costuma fazer depois que as flores caem?',
  next: 'inter_b',
  options: [
    o('cuido_normal', 'Continuo cuidando normalmente', { effects: { specificProblem: 'rotina_pos_floracao' } }),
    o('corto_haste', 'Corto a haste floral', { effects: { specificProblem: 'haste_floral' } }),
    o('mudo_regas', 'Mudo a frequência das regas', { effects: { specificProblem: 'rega_pos_floracao' } }),
    o('mais_adubo', 'Começo a utilizar mais adubo', { effects: { specificProblem: 'adubo_pos_floracao', q3Topic: 'adubacao' } }),
    o('nao_sei', 'Não sei exatamente o que fazer', { effects: { specificProblem: 'inseguranca_pos_floracao' } }),
  ],
});

node({
  id: 'q3b_tentativas',
  phase: 'detalhe_jornada',
  type: 'multi',
  multiField: 'previousAttempts',
  title: 'O que você já tentou para ajudar suas orquídeas a florescer novamente?',
  subtitle: 'Você pode marcar mais de uma alternativa.',
  next: 'inter_b',
  options: [
    o('adubos', 'Adubos comprados em lojas'),
    o('receitas', 'Receitas caseiras'),
    o('troca_vaso', 'Trocar o vaso ou substrato'),
    o('mudar_local', 'Mudar o local da planta'),
    o('dicas_internet', 'Seguir dicas de vídeos na internet'),
    o('nao_sei_comecar', 'Ainda não sei por onde começar', { exclusive: true }),
  ],
});

node({
  id: 'q3b_avaliacao',
  phase: 'detalhe_jornada',
  type: 'text',
  title: 'Qual aspecto dos cuidados você sente mais dificuldade de avaliar?',
  next: 'inter_b',
  options: [
    o('luz', 'A quantidade de luz', { effects: { specificProblem: 'avaliar_luz' } }),
    o('regas', 'A frequência das regas', { effects: { specificProblem: 'avaliar_rega' } }),
    o('adubos', 'A escolha dos adubos', { effects: { specificProblem: 'avaliar_adubo', q3Topic: 'adubacao' } }),
    o('raizes_folhas', 'A condição das raízes e folhas', { effects: { specificProblem: 'avaliar_raizes' } }),
    o('ciclos', 'Os ciclos de floração', { effects: { specificProblem: 'avaliar_ciclos' } }),
  ],
});

node({
  id: 'inter_b',
  phase: 'conscientizacao',
  type: 'educational',
  ctaLabel: 'QUERO CONTINUAR',
  next: 'q4',
});

// ---------------------------------------------------------------------------
// JORNADA C — orquídeas enfraquecidas
// ---------------------------------------------------------------------------

node({
  id: 'q2c',
  phase: 'objetivo',
  type: 'visual',
  layout: 'grid',
  title: 'Qual problema você mais percebe nas suas orquídeas?',
  options: [
    o('folhas', 'Folhas amarelas ou murchas', {
      image: 'folhas_amarelas',
      effects: { specificProblem: 'folhas_amarelas', learningPriority: 'recuperacao', q3Topic: 'rega' },
      next: 'q3c_folhas',
    }),
    o('raizes', 'Raízes secas ou apodrecidas', {
      image: 'raizes_problemas',
      effects: { specificProblem: 'raizes_problemas', learningPriority: 'recuperacao' },
      next: 'q3c_raizes',
    }),
    o('pragas', 'Manchas, insetos ou possíveis pragas', {
      image: 'pragas',
      effects: { specificProblem: 'pragas', learningPriority: 'recuperacao' },
      next: 'q3c_pragas',
    }),
    o('nao_sei', 'Plantas enfraquecidas, mas não sei o motivo', {
      image: 'planta_fraca',
      effects: { specificProblem: 'enfraquecida_sem_causa', learningPriority: 'recuperacao' },
      next: 'q3c_desconhecido',
    }),
  ],
});

node({
  id: 'q3c_folhas',
  phase: 'detalhe_jornada',
  type: 'text',
  title: 'Como você costuma regar essas orquídeas?',
  next: 'inter_c',
  options: [
    o('diariamente', 'Todos os dias', { effects: { careRoutine: 'rega_diaria' } }),
    o('vezes_semana', 'Algumas vezes por semana', { effects: { careRoutine: 'rega_semanal' } }),
    o('substrato_seco', 'Quando percebo que o substrato está seco', { effects: { careRoutine: 'rega_substrato' } }),
    o('frequencia_fixa', 'Sigo uma frequência fixa', { effects: { careRoutine: 'rega_fixa' } }),
    o('sem_rotina', 'Não tenho uma rotina definida', { effects: { careRoutine: 'rega_sem_rotina' } }),
  ],
});

node({
  id: 'q3c_raizes',
  phase: 'detalhe_jornada',
  type: 'text',
  title: 'Você costuma observar as raízes e as condições do substrato?',
  next: 'inter_c',
  options: [
    o('observo', 'Sim, observo frequentemente', { effects: { careRoutine: 'observa_raizes' } }),
    o('so_replantio', 'Só observo quando troco o vaso', { effects: { careRoutine: 'raizes_replantio' } }),
    o('dificuldade', 'Tenho dificuldade para identificar raízes saudáveis', { effects: { careRoutine: 'raizes_dificuldade' } }),
    o('nunca', 'Nunca observei com muita atenção', { effects: { careRoutine: 'raizes_nunca' } }),
  ],
});

node({
  id: 'q3c_pragas',
  phase: 'detalhe_jornada',
  type: 'text',
  title: 'Você já conseguiu identificar o que está acontecendo com suas plantas?',
  next: 'inter_c',
  options: [
    o('insetos', 'Sim, encontrei insetos', { effects: { careRoutine: 'pragas_insetos' } }),
    o('manchas', 'Vejo manchas, mas não sei a causa', { effects: { careRoutine: 'pragas_manchas' } }),
    o('produtos', 'Já utilizei alguns produtos, mas tenho dúvidas', { effects: { careRoutine: 'pragas_produtos' } }),
    o('nao_identifiquei', 'Ainda não consegui identificar', { effects: { careRoutine: 'pragas_desconhecido' } }),
  ],
});

node({
  id: 'q3c_desconhecido',
  phase: 'detalhe_jornada',
  type: 'text',
  title: 'Qual cuidado você sente mais dificuldade de realizar?',
  next: 'inter_c',
  options: [
    o('quando_regar', 'Saber quando regar', { effects: { careRoutine: 'dif_rega' } }),
    o('adubo', 'Escolher o adubo correto', { effects: { careRoutine: 'dif_adubo' } }),
    o('trocar_vaso', 'Trocar o vaso e o substrato', { effects: { careRoutine: 'dif_replantio' } }),
    o('identificar', 'Identificar problemas nas folhas e raízes', { effects: { careRoutine: 'dif_identificar' } }),
    o('ambiente', 'Escolher o ambiente adequado', { effects: { careRoutine: 'dif_ambiente' } }),
  ],
});

node({
  id: 'inter_c',
  phase: 'conscientizacao',
  type: 'educational',
  ctaLabel: 'QUERO APRENDER MAIS',
  next: 'q4',
});

// ---------------------------------------------------------------------------
// JORNADA D — coleção com diferentes condições
// ---------------------------------------------------------------------------

node({
  id: 'q2d',
  phase: 'objetivo',
  type: 'text',
  title: 'Qual seria sua prioridade para melhorar sua coleção?',
  options: [
    o('recuperar', 'Recuperar minhas orquídeas enfraquecidas', {
      effects: { desiredImprovement: 'recuperar', learningPriority: 'recuperacao' },
      next: 'q3d_recuperar',
    }),
    o('reflorecer', 'Fazer algumas orquídeas voltarem a florescer', {
      effects: { desiredImprovement: 'reflorecer', learningPriority: 'floracao' },
      next: 'q3d_floracao',
    }),
    o('manter', 'Manter minhas orquídeas floridas e saudáveis', {
      effects: { desiredImprovement: 'manter', learningPriority: 'manutencao' },
      next: 'q3d_manter',
    }),
    o('variedades', 'Aprender a cuidar de diferentes variedades', {
      effects: { desiredImprovement: 'variedades', learningPriority: 'colecao' },
      next: 'q3d_variedades',
    }),
    o('multiplicar', 'Multiplicar minhas plantas e ampliar a coleção', {
      effects: { desiredImprovement: 'multiplicar', learningPriority: 'colecao' },
      next: 'q3d_multiplicar',
    }),
  ],
});

node({
  id: 'q3d_recuperar',
  phase: 'detalhe_jornada',
  type: 'text',
  title: 'Qual sinal você mais percebe nas orquídeas que deseja recuperar?',
  next: 'inter_d',
  options: [
    o('folhas', 'Folhas amarelas ou murchas', { effects: { specificProblem: 'folhas_amarelas' } }),
    o('raizes', 'Raízes enfraquecidas', { effects: { specificProblem: 'raizes_problemas' } }),
    o('pragas', 'Manchas ou possíveis pragas', { effects: { specificProblem: 'pragas' } }),
    o('nao_identifico', 'Não consigo identificar', { effects: { specificProblem: 'enfraquecida_sem_causa' } }),
  ],
});

node({
  id: 'q3d_floracao',
  phase: 'detalhe_jornada',
  type: 'text',
  title: 'Há quanto tempo as orquídeas que você deseja ver floridas estão sem flores?',
  next: 'inter_d',
  options: [
    o('menos_3', 'Menos de 3 meses', { effects: { floweringInterval: 'menos_3_meses' } }),
    o('3_6', 'Entre 3 e 6 meses', { effects: { floweringInterval: '3_6_meses' } }),
    o('mais_6', 'Mais de 6 meses', { effects: { floweringInterval: 'mais_6_meses' } }),
    o('nao_sei', 'Não sei ao certo', { effects: { floweringInterval: 'indefinido' } }),
  ],
});

node({
  id: 'q3d_manter',
  phase: 'detalhe_jornada',
  type: 'text',
  title: 'Qual cuidado gera mais dúvidas nas suas orquídeas floridas?',
  next: 'inter_d',
  options: [
    o('rega', 'Rega', { effects: { specificProblem: 'rega_floracao' } }),
    o('adubacao', 'Adubação', { effects: { specificProblem: 'adubo_floracao' } }),
    o('duracao', 'Duração das flores', { effects: { specificProblem: 'duracao' } }),
    o('pos_floracao', 'Cuidados depois da floração', { effects: { specificProblem: 'pos_floracao' } }),
  ],
});

node({
  id: 'q3d_variedades',
  phase: 'detalhe_jornada',
  type: 'text',
  title: 'Você consegue identificar quais variedades possui?',
  next: 'inter_d',
  options: [
    o('todas', 'Sim, conheço todas', { effects: { specificProblem: 'conhece_variedades' } }),
    o('algumas', 'Conheço apenas algumas', { effects: { specificProblem: 'algumas_variedades' } }),
    o('maioria_nao', 'Não sei identificar a maioria', { effects: { specificProblem: 'nao_identifica_variedades' } }),
    o('aprender', 'Gostaria de aprender mais sobre elas', { effects: { specificProblem: 'aprender_variedades' } }),
  ],
});

node({
  id: 'q3d_multiplicar',
  phase: 'detalhe_jornada',
  type: 'text',
  title: 'Você já tentou multiplicar suas orquídeas?',
  next: 'inter_d',
  options: [
    o('bons', 'Sim, com bons resultados', { effects: { specificProblem: 'mudas_sucesso' } }),
    o('dificuldades', 'Sim, mas tive dificuldades', { effects: { specificProblem: 'mudas_dificuldade' } }),
    o('nao_tentei', 'Ainda não tentei', { effects: { specificProblem: 'mudas_iniciante' } }),
    o('tecnica', 'Não sei qual técnica utilizar', { effects: { specificProblem: 'mudas_especies' } }),
  ],
});

node({
  id: 'inter_d',
  phase: 'conscientizacao',
  type: 'educational',
  ctaLabel: 'CONTINUAR MEU PLANO',
  next: 'q4',
});

// ---------------------------------------------------------------------------
// JORNADA E — iniciantes
// ---------------------------------------------------------------------------

node({
  id: 'q2e',
  phase: 'objetivo',
  type: 'text',
  title: 'O que mais desperta seu interesse pelas orquídeas?',
  options: [
    o('primeira', 'Quero cultivar minha primeira orquídea', {
      effects: { desiredImprovement: 'primeira_orquidea', learningPriority: 'iniciante' },
      next: 'q3e_primeira',
    }),
    o('decorar', 'Quero decorar minha casa com flores', {
      effects: { desiredImprovement: 'decorar', learningPriority: 'iniciante' },
      next: 'q3e_decorar',
    }),
    o('hobby', 'Quero descobrir um novo hobby', {
      effects: { desiredImprovement: 'hobby', learningPriority: 'iniciante' },
      next: 'q3e_hobby',
    }),
    o('colecao', 'Sonho em construir uma coleção', {
      effects: { desiredImprovement: 'colecao_futura', learningPriority: 'iniciante' },
      next: 'q3e_colecao',
    }),
  ],
});

node({
  id: 'q3e_primeira',
  phase: 'detalhe_jornada',
  type: 'text',
  title: 'Qual é sua maior preocupação antes de começar?',
  next: 'inter_e',
  options: [
    o('especie', 'Não saber escolher a espécie certa', { effects: { specificProblem: 'escolher_especie' } }),
    o('regar', 'Não saber quando regar', { effects: { specificProblem: 'quando_regar' } }),
    o('perder', 'Acabar perdendo minha planta', { effects: { specificProblem: 'medo_perder' } }),
    o('gastos', 'Gastar com materiais desnecessários', { effects: { specificProblem: 'gastos' } }),
  ],
});

node({
  id: 'q3e_decorar',
  phase: 'detalhe_jornada',
  type: 'text',
  title: 'Como você imagina utilizar suas orquídeas na decoração?',
  next: 'inter_e',
  options: [
    o('sala', 'Enfeitar minha sala ou quarto', { effects: { specificProblem: 'decorar_sala' } }),
    o('janela', 'Criar um cantinho próximo à janela', { effects: { specificProblem: 'decorar_janela' } }),
    o('varanda', 'Decorar minha varanda', { effects: { specificProblem: 'decorar_varanda' } }),
    o('escolhendo', 'Ainda estou escolhendo o melhor lugar', { effects: { specificProblem: 'decorar_escolhendo' } }),
  ],
});

node({
  id: 'q3e_hobby',
  phase: 'detalhe_jornada',
  type: 'text',
  title: 'O que você mais procura nesse novo hobby?',
  next: 'inter_e',
  options: [
    o('paz', 'Um momento de paz e tranquilidade', { effects: { specificProblem: 'tranquilidade' } }),
    o('aprender', 'Aprender algo novo', { effects: { specificProblem: 'aprender' } }),
    o('natureza', 'Ter mais contato com a natureza', { effects: { specificProblem: 'natureza' } }),
    o('satisfacao', 'Sentir a satisfação de cultivar minhas próprias flores', { effects: { specificProblem: 'satisfacao' } }),
  ],
});

node({
  id: 'q3e_colecao',
  phase: 'detalhe_jornada',
  type: 'text',
  title: 'Como você imagina sua futura coleção?',
  next: 'inter_e',
  options: [
    o('cantinho', 'Um pequeno cantinho com poucos vasos', { effects: { specificProblem: 'cantinho_poucos' } }),
    o('varanda', 'Uma varanda cheia de orquídeas', { effects: { specificProblem: 'varanda_cheia' } }),
    o('jardim', 'Um jardim com várias espécies', { effects: { specificProblem: 'jardim_especies' } }),
    o('orquidario', 'Meu próprio orquidário', { effects: { specificProblem: 'orquidario_proprio' } }),
  ],
});

node({
  id: 'inter_e',
  phase: 'conscientizacao',
  type: 'educational',
  ctaLabel: 'CONTINUAR MEU PLANO',
  next: 'q4i',
});

// ---------------------------------------------------------------------------
// PERGUNTA 4 — experiência
// ---------------------------------------------------------------------------

node({
  id: 'q4',
  phase: 'experiencia',
  type: 'text',
  title: 'Há quanto tempo você cultiva orquídeas?',
  next: 'q5',
  options: [
    o('menos_1', 'Comecei há menos de 1 ano', { effects: { experienceLevel: 'menos_1_ano' } }),
    o('1_3', 'Entre 1 e 3 anos', { effects: { experienceLevel: '1_3_anos' } }),
    o('3_5', 'Entre 3 e 5 anos', { effects: { experienceLevel: '3_5_anos' } }),
    o('mais_5', 'Mais de 5 anos', { effects: { experienceLevel: 'mais_5_anos' } }),
  ],
});

node({
  id: 'q4i',
  phase: 'experiencia',
  type: 'text',
  title: 'Qual é sua experiência com o cultivo de plantas?',
  next: 'q5i',
  options: [
    o('nunca', 'Nunca cultivei plantas', { effects: { experienceLevel: 'nenhuma' } }),
    o('algumas', 'Tenho algumas plantas em casa', { effects: { experienceLevel: 'algumas_plantas' } }),
    o('jardinagem', 'Gosto de jardinagem, mas nunca cultivei orquídeas', { effects: { experienceLevel: 'jardinagem_sem_orquideas' } }),
    o('passado', 'Já cuidei de orquídeas no passado, mas quero recomeçar', { effects: { experienceLevel: 'recomecando' } }),
  ],
});

// ---------------------------------------------------------------------------
// PERGUNTA 5 — quantidade
// ---------------------------------------------------------------------------

node({
  id: 'q5',
  phase: 'quantidade',
  type: 'text',
  title: 'Quantas orquídeas você tem atualmente?',
  next: 'q6',
  options: [
    o('uma', 'Apenas uma', { effects: { orchidQuantity: 'uma' } }),
    o('2_5', 'Entre 2 e 5', { effects: { orchidQuantity: '2_5' } }),
    o('6_10', 'Entre 6 e 10', { effects: { orchidQuantity: '6_10' } }),
    o('11_20', 'Entre 11 e 20', { effects: { orchidQuantity: '11_20' } }),
    o('mais_20', 'Mais de 20', { effects: { orchidQuantity: 'mais_20' } }),
  ],
});

node({
  id: 'q5i',
  phase: 'quantidade',
  type: 'text',
  title: 'Com quantas orquídeas você gostaria de começar?',
  next: 'q6i',
  options: [
    o('uma', 'Apenas uma, para aprender', { effects: { orchidQuantity: 'comecar_uma' } }),
    o('duas_tres', 'Duas ou três', { effects: { orchidQuantity: 'comecar_2_3' } }),
    o('variadas', 'Algumas variedades diferentes', { effects: { orchidQuantity: 'comecar_variadas' } }),
    o('nao_decidi', 'Ainda não decidi', { effects: { orchidQuantity: 'comecar_indefinido' } }),
  ],
});

// ---------------------------------------------------------------------------
// PERGUNTA 6 — ambiente de cultivo
// ---------------------------------------------------------------------------

const envOptions = (prefix: string): QuizOption[] => [
  o('dentro_casa', 'Dentro de casa', {
    image: 'dentro_casa',
    effects: { cultivationEnvironment: 'dentro_casa' },
    next: 'q7_casa',
  }),
  o('varanda', 'Na varanda ou sacada', {
    image: 'varanda',
    effects: { cultivationEnvironment: 'varanda' },
    next: 'q7_varanda',
  }),
  o('quintal', 'No quintal ou jardim', {
    image: 'quintal',
    effects: { cultivationEnvironment: 'quintal' },
    next: 'q7_quintal',
  }),
  o('orquidario', 'Em um orquidário', {
    image: 'orquidario',
    effects: { cultivationEnvironment: 'orquidario' },
    next: resolveQ7Orquidario,
  }),
  o('varios', prefix, {
    effects: { cultivationEnvironment: 'varios' },
    next: 'q7_varios',
  }),
];

node({
  id: 'q6',
  phase: 'ambiente',
  type: 'visual',
  layout: 'grid_plus',
  title: 'Onde você costuma cultivar suas orquídeas?',
  options: envOptions('Utilizo vários ambientes'),
});

node({
  id: 'q6i',
  phase: 'ambiente',
  type: 'visual',
  layout: 'grid_plus',
  title: 'Onde você gostaria de cultivar suas orquídeas?',
  options: envOptions('Ainda não escolhi um local'),
});

// ---------------------------------------------------------------------------
// PERGUNTA 7 — condições do ambiente
// ---------------------------------------------------------------------------

node({
  id: 'q7_casa',
  phase: 'ambiente_detalhe',
  type: 'text',
  title: 'Como é a iluminação do local onde suas orquídeas ficam ou ficarão?',
  next: resolveQ8,
  options: [
    o('luz_indireta', 'Recebe bastante luz natural indireta', { effects: { environmentDetails: 'luz_indireta' } }),
    o('sol_direto', 'Recebe sol direto em alguns horários', { effects: { environmentDetails: 'sol_direto' } }),
    o('pouca_luz', 'Recebe pouca luz natural', { effects: { environmentDetails: 'pouca_luz' } }),
    o('nao_observei', 'Ainda não observei', { effects: { environmentDetails: 'nao_observou' } }),
  ],
});

node({
  id: 'q7_varanda',
  phase: 'ambiente_detalhe',
  type: 'text',
  title: 'Como é a incidência de sol na sua varanda?',
  next: resolveQ8,
  options: [
    o('sol_manha', 'Recebe sol pela manhã', { effects: { environmentDetails: 'sol_manha' } }),
    o('sol_tarde', 'Recebe sol intenso à tarde', { effects: { environmentDetails: 'sol_tarde' } }),
    o('sem_sol', 'É iluminada, mas sem sol direto', { effects: { environmentDetails: 'sem_sol_direto' } }),
    o('nao_sei', 'Não sei identificar', { effects: { environmentDetails: 'nao_observou' } }),
  ],
});

node({
  id: 'q7_quintal',
  phase: 'ambiente_detalhe',
  type: 'text',
  title: 'Como é o local do quintal destinado às orquídeas?',
  next: resolveQ8,
  options: [
    o('arvores', 'Fica protegido por árvores', { effects: { environmentDetails: 'protegido_arvores' } }),
    o('sombrite', 'Possui cobertura ou sombrite', { effects: { environmentDetails: 'sombrite' } }),
    o('sol_direto', 'Recebe bastante sol direto', { effects: { environmentDetails: 'sol_direto' } }),
    o('organizar', 'Ainda preciso organizar o espaço', { effects: { environmentDetails: 'organizar_espaco' } }),
  ],
});

node({
  id: 'q7_orquidario',
  phase: 'ambiente_detalhe',
  type: 'text',
  title: 'Como você organiza suas orquídeas no orquidário?',
  next: resolveQ8,
  options: [
    o('variedades', 'Organizo conforme as variedades', { effects: { environmentDetails: 'por_variedades' } }),
    o('espaco', 'Organizo conforme o espaço disponível', { effects: { environmentDetails: 'por_espaco' } }),
    o('iguais', 'Todas recebem cuidados semelhantes', { effects: { environmentDetails: 'cuidados_iguais' } }),
    o('duvidas', 'Tenho dúvidas sobre a melhor organização', { effects: { environmentDetails: 'duvidas_organizacao' } }),
  ],
});

node({
  id: 'q7i_orquidario',
  phase: 'ambiente_detalhe',
  type: 'text',
  title: 'O que você já possui para montar seu orquidário?',
  next: resolveQ8,
  options: [
    o('coberto', 'Um espaço coberto', { effects: { environmentDetails: 'espaco_coberto' } }),
    o('jardim', 'Um espaço no jardim', { effects: { environmentDetails: 'espaco_jardim' } }),
    o('materiais', 'Alguns materiais', { effects: { environmentDetails: 'alguns_materiais' } }),
    o('planejando', 'Ainda estou planejando', { effects: { environmentDetails: 'planejando' } }),
  ],
});

node({
  id: 'q7_varios',
  phase: 'ambiente_detalhe',
  type: 'text',
  title: 'Qual é sua maior dúvida sobre o ambiente de cultivo?',
  next: resolveQ8,
  options: [
    o('luz', 'Saber a quantidade adequada de luz', { effects: { environmentDetails: 'duvida_luz' } }),
    o('sol', 'Proteger as plantas do sol excessivo', { effects: { environmentDetails: 'duvida_sol' } }),
    o('ventilado', 'Encontrar um espaço bem ventilado', { effects: { environmentDetails: 'duvida_ventilacao' } }),
    o('local', 'Escolher o melhor local para cada variedade', { effects: { environmentDetails: 'duvida_local' } }),
  ],
});

// ---------------------------------------------------------------------------
// PERGUNTA 8 — investigação específica da rotina
// ---------------------------------------------------------------------------

node({
  id: 'q8f_adubo',
  phase: 'rotina',
  type: 'text',
  title: 'Como você costuma adubar suas orquídeas?',
  next: 'perfil',
  options: [
    o('especificos', 'Utilizo adubos específicos', { effects: { careRoutine: 'adubo_especifico' } }),
    o('caseiras', 'Utilizo receitas caseiras', { effects: { careRoutine: 'adubo_caseiro' } }),
    o('as_vezes', 'Adubo de vez em quando', { effects: { careRoutine: 'adubo_irregular' } }),
    o('nao_adubo', 'Não costumo adubar', { effects: { careRoutine: 'sem_adubo' } }),
    o('duvidas', 'Tenho dúvidas sobre a maneira correta', { effects: { careRoutine: 'adubo_duvidas' } }),
  ],
});

node({
  id: 'q8f_sinais',
  phase: 'rotina',
  type: 'text',
  title: 'Você sabe identificar quando uma orquídea está se preparando para uma nova floração?',
  next: 'perfil',
  options: [
    o('reconheco', 'Sim, consigo reconhecer os sinais', { effects: { careRoutine: 'reconhece_sinais' } }),
    o('alguns', 'Consigo reconhecer alguns sinais', { effects: { careRoutine: 'alguns_sinais' } }),
    o('raizes_hastes', 'Tenho dificuldade para diferenciar raízes e hastes', { effects: { careRoutine: 'dif_raiz_haste' } }),
    o('nao_sei', 'Ainda não sei identificar', { effects: { careRoutine: 'nao_identifica_sinais' } }),
  ],
});

node({
  id: 'q8m',
  phase: 'rotina',
  type: 'text',
  title: 'O que você costuma fazer para cuidar das suas orquídeas durante a floração?',
  next: 'perfil',
  options: [
    o('rotina', 'Mantenho uma rotina de rega e observação', { effects: { careRoutine: 'rotina_observacao' } }),
    o('mudo_lugar', 'Mudo a planta de lugar', { effects: { careRoutine: 'muda_lugar' } }),
    o('adubo_mais', 'Adubo com mais frequência', { effects: { careRoutine: 'adubo_mais' } }),
    o('dicas', 'Sigo dicas que encontro na internet', { effects: { careRoutine: 'dicas_internet' } }),
    o('duvidas', 'Tenho dúvidas sobre quais cuidados manter', { effects: { careRoutine: 'duvidas_manutencao' } }),
  ],
});

node({
  id: 'q8r',
  phase: 'rotina',
  type: 'text',
  title: 'Quando percebe que uma orquídea está enfraquecida, o que costuma fazer?',
  next: 'perfil',
  options: [
    o('observo', 'Observo as raízes e o substrato', { effects: { careRoutine: 'observa_raizes' } }),
    o('mudo_regas', 'Mudo a frequência das regas', { effects: { careRoutine: 'muda_regas' } }),
    o('produtos', 'Utilizo adubos ou produtos', { effects: { careRoutine: 'usa_produtos' } }),
    o('dicas', 'Procuro dicas na internet', { effects: { careRoutine: 'dicas_internet' } }),
    o('nao_sei', 'Não sei por onde começar', { effects: { careRoutine: 'nao_sabe_comecar' } }),
  ],
});

node({
  id: 'q8r_substrato',
  phase: 'rotina',
  type: 'text',
  title: 'Além da rega, como você costuma avaliar o substrato e as raízes?',
  next: 'perfil',
  options: [
    o('observo', 'Observo as raízes e o substrato regularmente', { effects: { careRoutine: 'observa_raizes' } }),
    o('replantio', 'Avalio principalmente na hora do replantio', { effects: { careRoutine: 'raizes_replantio' } }),
    o('dificuldade', 'Tenho dificuldade para identificar raízes saudáveis', { effects: { careRoutine: 'raizes_dificuldade' } }),
    o('nunca', 'Nunca avaliei com muita atenção', { effects: { careRoutine: 'raizes_nunca' } }),
  ],
});

node({
  id: 'q8c',
  phase: 'rotina',
  type: 'text',
  title: 'Como você escolhe os cuidados para diferentes variedades de orquídeas?',
  next: 'perfil',
  options: [
    o('pesquiso', 'Pesquiso as necessidades de cada variedade', { effects: { careRoutine: 'pesquisa_variedades' } }),
    o('rotina_igual', 'Sigo uma rotina semelhante para todas', { effects: { careRoutine: 'rotina_igual' } }),
    o('vasos', 'Utilizo diferentes vasos e substratos', { effects: { careRoutine: 'vasos_diferentes' } }),
    o('tentativa', 'Aprendo principalmente por tentativa e observação', { effects: { careRoutine: 'tentativa_erro' } }),
    o('organizar', 'Gostaria de organizar melhor meus cuidados', { effects: { careRoutine: 'organizar_cuidados' } }),
  ],
});

node({
  id: 'q8i',
  phase: 'rotina',
  type: 'text',
  title: 'O que você gostaria de aprender primeiro?',
  next: 'perfil',
  options: [
    o('escolher', 'Escolher uma orquídea saudável', { effects: { careRoutine: 'aprender_escolher' } }),
    o('regar', 'Saber quando e como regar', { effects: { careRoutine: 'aprender_rega' } }),
    o('vasos', 'Escolher vasos e substratos', { effects: { careRoutine: 'aprender_vasos' } }),
    o('iluminacao', 'Entender a iluminação e adubação', { effects: { careRoutine: 'aprender_luz_adubo' } }),
    o('rotina', 'Aprender uma rotina completa desde o início', { effects: { careRoutine: 'aprender_rotina' } }),
  ],
});

// ---------------------------------------------------------------------------
// TELA DE REVELAÇÃO DO PERFIL (após pergunta 8)
// ---------------------------------------------------------------------------

node({
  id: 'perfil',
  phase: 'revelacao_perfil',
  type: 'profile',
  ctaLabel: 'DEFINIR MEUS OBJETIVOS',
  next: resolveQ9,
});

// ---------------------------------------------------------------------------
// PERGUNTA 9 — visualização do futuro
// ---------------------------------------------------------------------------

const q9Title = 'Como você gostaria que suas orquídeas estivessem no futuro?';

node({
  id: 'q9f',
  phase: 'objetivo_visual',
  type: 'visual',
  layout: 'grid',
  title: q9Title,
  options: [
    o('abundantes', 'Cheias de flores bonitas e abundantes', {
      image: 'flores_abundantes',
      effects: { visualGoal: 'flores_abundantes', goalCategory: 'flores' },
      next: 'q10_flores',
    }),
    o('fortes', 'Fortes e preparadas para novas florações', {
      image: 'plantas_fortes',
      effects: { visualGoal: 'fortes_floracoes', goalCategory: 'flores' },
      next: 'q10_flores',
    }),
    o('cantinho', 'Em um cantinho da casa todo florido', {
      image: 'cantinho_florido',
      effects: { visualGoal: 'cantinho_florido', goalCategory: 'flores' },
      next: 'q10_flores',
    }),
    o('variedades', 'Com diferentes variedades florescendo em seus ciclos', {
      image: 'variedades_flor',
      effects: { visualGoal: 'variedades_ciclos', goalCategory: 'flores' },
      next: 'q10_flores',
    }),
  ],
});

node({
  id: 'q9m',
  phase: 'objetivo_visual',
  type: 'visual',
  layout: 'grid',
  title: q9Title,
  options: [
    o('duradouras', 'Com flores bonitas por mais tempo', {
      image: 'flores_duradouras',
      effects: { visualGoal: 'flores_duradouras', goalCategory: 'manutencao' },
      next: 'q10_manutencao',
    }),
    o('saudaveis', 'Saudáveis durante e depois da floração', {
      image: 'plantas_fortes',
      effects: { visualGoal: 'saudaveis_ciclos', goalCategory: 'manutencao' },
      next: 'q10_manutencao',
    }),
    o('novas', 'Com novas florações ao longo dos próximos ciclos', {
      image: 'nova_haste',
      effects: { visualGoal: 'novas_floracoes', goalCategory: 'flores' },
      next: 'q10_flores',
    }),
    o('colecao', 'Em uma coleção cada vez mais bonita', {
      image: 'colecao_bonita',
      effects: { visualGoal: 'colecao_bonita', goalCategory: 'manutencao' },
      next: 'q10_manutencao',
    }),
  ],
});

node({
  id: 'q9r',
  phase: 'objetivo_visual',
  type: 'visual',
  layout: 'grid',
  title: q9Title,
  options: [
    o('folhas_raizes', 'Com folhas e raízes saudáveis', {
      image: 'folhas_raizes_saudaveis',
      effects: { visualGoal: 'folhas_raizes_saudaveis', goalCategory: 'saude' },
      next: 'q10_saude',
    }),
    o('recuperadas', 'Recuperadas e cheias de vida', {
      image: 'recuperada_vida',
      effects: { visualGoal: 'recuperadas', goalCategory: 'saude' },
      next: 'q10_saude',
    }),
    o('fortes', 'Fortes e preparadas para futuras florações', {
      image: 'plantas_fortes',
      effects: { visualGoal: 'fortes_floracoes', goalCategory: 'flores' },
      next: 'q10_flores',
    }),
    o('rotina', 'Com uma rotina de cuidados que evite novas perdas', {
      image: 'rotina_cuidados',
      effects: { visualGoal: 'rotina_prevencao', goalCategory: 'saude' },
      next: 'q10_saude',
    }),
  ],
});

node({
  id: 'q9c',
  phase: 'objetivo_visual',
  type: 'visual',
  layout: 'grid',
  title: q9Title,
  options: [
    o('especies', 'Com diversas espécies e variedades', {
      image: 'especies_variedades',
      effects: { visualGoal: 'diversas_especies', goalCategory: 'colecao' },
      next: 'q10_colecao',
    }),
    o('mudinhas', 'Com várias mudinhas cultivadas por mim', {
      image: 'mudinhas',
      effects: { visualGoal: 'mudinhas', goalCategory: 'colecao' },
      next: 'q10_colecao',
    }),
    o('varanda', 'Em uma varanda cheia de flores', {
      image: 'varanda_flores',
      effects: { visualGoal: 'varanda_flores', goalCategory: 'colecao' },
      next: 'q10_colecao',
    }),
    o('orquidario', 'Em meu próprio orquidário', {
      image: 'orquidario_proprio',
      effects: { visualGoal: 'orquidario_proprio', goalCategory: 'colecao' },
      next: 'q10_colecao',
    }),
  ],
});

node({
  id: 'q9i',
  phase: 'objetivo_visual',
  type: 'visual',
  layout: 'grid',
  title: q9Title,
  options: [
    o('primeira', 'Com minha primeira orquídea saudável', {
      image: 'primeira_orquidea',
      effects: { visualGoal: 'primeira_saudavel', goalCategory: 'hobby' },
      next: 'q10_hobby',
    }),
    o('cantinho', 'Com um pequeno cantinho cheio de flores', {
      image: 'cantinho_florido',
      effects: { visualGoal: 'cantinho_florido', goalCategory: 'hobby' },
      next: 'q10_hobby',
    }),
    o('varias', 'Com várias orquídeas bonitas dentro de casa', {
      image: 'varias_em_casa',
      effects: { visualGoal: 'varias_em_casa', goalCategory: 'hobby' },
      next: 'q10_hobby',
    }),
    o('colecao', 'Com uma coleção construída aos poucos', {
      image: 'colecao_aos_poucos',
      effects: { visualGoal: 'colecao_aos_poucos', goalCategory: 'hobby' },
      next: 'q10_hobby',
    }),
  ],
});

// ---------------------------------------------------------------------------
// PERGUNTA 10 — ativação emocional
// ---------------------------------------------------------------------------

node({
  id: 'q10_flores',
  phase: 'motivacao',
  type: 'text',
  title: 'O que significaria para você admirar suas próprias orquídeas cheias de flores?',
  next: 'linha_tempo',
  options: [
    o('alegria', 'Sentir a alegria de vê-las florescer', { effects: { emotionalGoal: 'alegria' } }),
    o('orgulho', 'Sentir orgulho dos meus cuidados', { effects: { emotionalGoal: 'orgulho' } }),
    o('casa', 'Deixar minha casa ainda mais bonita', { effects: { emotionalGoal: 'casa_bonita' } }),
    o('paz', 'Ter momentos de paz e tranquilidade', { effects: { emotionalGoal: 'tranquilidade' } }),
    o('compartilhar', 'Compartilhar minhas flores com pessoas queridas', { effects: { emotionalGoal: 'compartilhar' } }),
  ],
});

node({
  id: 'q10_saude',
  phase: 'motivacao',
  type: 'text',
  title: 'Como você se sentiria ao acompanhar a recuperação das suas orquídeas?',
  next: 'linha_tempo',
  options: [
    o('feliz', 'Feliz por conseguir cuidar das plantas que amo', { effects: { emotionalGoal: 'feliz_cuidar' } }),
    o('aliviada', 'Aliviada por saber como cuidar melhor delas', { effects: { emotionalGoal: 'alivio' } }),
    o('orgulhosa', 'Orgulhosa dos resultados dos meus cuidados', { effects: { emotionalGoal: 'orgulho' } }),
    o('confiante', 'Mais confiante para cultivar outras plantas', { effects: { emotionalGoal: 'confianca' } }),
  ],
});

node({
  id: 'q10_colecao',
  phase: 'motivacao',
  type: 'text',
  title: 'Qual seria sua maior satisfação ao desenvolver sua coleção?',
  next: 'linha_tempo',
  options: [
    o('cultivadas', 'Ter orquídeas cultivadas por mim', { effects: { emotionalGoal: 'orgulho' } }),
    o('variedades', 'Admirar diferentes variedades e cores', { effects: { emotionalGoal: 'admirar_variedades' } }),
    o('cantinho', 'Construir meu próprio cantinho de flores', { effects: { emotionalGoal: 'cantinho' } }),
    o('mudas', 'Compartilhar mudas com amigas e familiares', { effects: { emotionalGoal: 'compartilhar' } }),
    o('aprender', 'Aprender cada vez mais sobre jardinagem', { effects: { emotionalGoal: 'aprender' } }),
  ],
});

node({
  id: 'q10_hobby',
  phase: 'motivacao',
  type: 'text',
  title: 'O que mais deixaria você feliz ao começar a cultivar?',
  next: 'linha_tempo',
  options: [
    o('crescer', 'Ver minha primeira orquídea crescer', { effects: { emotionalGoal: 'alegria' } }),
    o('lazer', 'Ter um novo momento de lazer', { effects: { emotionalGoal: 'tranquilidade' } }),
    o('casa', 'Deixar minha casa mais bonita', { effects: { emotionalGoal: 'casa_bonita' } }),
    o('aprender', 'Aprender algo novo', { effects: { emotionalGoal: 'aprender' } }),
    o('natureza', 'Ter mais contato com a natureza', { effects: { emotionalGoal: 'natureza' } }),
  ],
});

node({
  id: 'q10_manutencao',
  phase: 'motivacao',
  type: 'text',
  title: 'O que mais deseja aproveitar em suas orquídeas floridas?',
  next: 'linha_tempo',
  options: [
    o('beleza', 'Admirar a beleza das flores', { effects: { emotionalGoal: 'alegria' } }),
    o('orgulho', 'Sentir orgulho dos meus cuidados', { effects: { emotionalGoal: 'orgulho' } }),
    o('ambiente', 'Desfrutar de um ambiente mais bonito', { effects: { emotionalGoal: 'casa_bonita' } }),
    o('evoluir', 'Continuar aprendendo e evoluindo', { effects: { emotionalGoal: 'aprender' } }),
  ],
});

// ---------------------------------------------------------------------------
// TELA DE VISUALIZAÇÃO DA TRANSFORMAÇÃO
// ---------------------------------------------------------------------------

node({
  id: 'linha_tempo',
  phase: 'transformacao',
  type: 'timeline',
  ctaLabel: 'QUERO ALCANÇAR MEU OBJETIVO',
  next: 'q11',
});

// ---------------------------------------------------------------------------
// PERGUNTA 11 — objeções
// ---------------------------------------------------------------------------

node({
  id: 'q11',
  phase: 'objecao',
  type: 'text',
  title: 'O que mais dificulta seu aprendizado sobre orquídeas atualmente?',
  next: 'objecao_msg',
  options: [
    o('confusas', 'As informações na internet são muito confusas', { effects: { mainObjection: 'info_confusa' } }),
    o('experiencia', 'Não tenho muita experiência', { effects: { mainObjection: 'pouca_experiencia' } }),
    o('gastos', 'Não quero gastar com produtos desnecessários', { effects: { mainObjection: 'gastos' } }),
    o('tempo', 'Não tenho muito tempo para aprender', { effects: { mainObjection: 'falta_tempo' } }),
    o('digital', 'Tenho dificuldade para utilizar plataformas digitais', { effects: { mainObjection: 'tecnologia' } }),
    o('aprofundar', 'Não tenho grandes dificuldades, mas quero aprofundar meus conhecimentos', { effects: { mainObjection: 'aprofundar' } }),
  ],
});

node({
  id: 'objecao_msg',
  phase: 'quebra_objecao',
  type: 'educational',
  ctaLabel: 'CONTINUAR',
  next: resolveQ12,
});

// ---------------------------------------------------------------------------
// PERGUNTA 12 — personalização do aprendizado
// ---------------------------------------------------------------------------

node({
  id: 'q12_tempo',
  phase: 'personalizacao',
  type: 'text',
  title: 'Como você prefere encaixar o aprendizado na sua rotina?',
  next: 'metodo_rnf',
  options: [
    o('minutos', 'Alguns minutos por dia', { effects: { studyRoutine: 'minutos_dia' } }),
    o('semana', 'Uma ou duas vezes por semana', { effects: { studyRoutine: '1_2_semana' } }),
    o('fds', 'Nos finais de semana', { effects: { studyRoutine: 'fins_semana' } }),
    o('duvida', 'Sempre que surgir uma dúvida', { effects: { studyRoutine: 'sob_demanda' } }),
  ],
});

node({
  id: 'q12_formato',
  phase: 'personalizacao',
  type: 'text',
  title: 'Qual formato deixaria o aprendizado mais fácil para você?',
  next: 'metodo_rnf',
  options: [
    o('videos', 'Vídeos simples, acessíveis pelo celular', { effects: { learningFormat: 'videos' } }),
    o('guias', 'Guias ilustrados com passo a passo', { effects: { learningFormat: 'guias' } }),
    o('consulta', 'Materiais que posso consultar quando precisar', { effects: { learningFormat: 'consulta' } }),
    o('combinacao', 'Uma combinação desses formatos', { effects: { learningFormat: 'combinado' } }),
  ],
});

node({
  id: 'q12_aprender',
  phase: 'personalizacao',
  type: 'text',
  title: 'Como você gostaria de aprender a cuidar das suas orquídeas?',
  next: 'metodo_rnf',
  options: [
    o('videoaulas', 'Com videoaulas práticas', { effects: { learningFormat: 'videos' } }),
    o('guia', 'Com um guia ilustrado passo a passo', { effects: { learningFormat: 'guias' } }),
    o('calendarios', 'Com calendários de cuidados', { effects: { learningFormat: 'calendarios' } }),
    o('todos', 'Com todos esses materiais organizados', { effects: { learningFormat: 'combinado' } }),
  ],
});

node({
  id: 'q12_economia',
  phase: 'personalizacao',
  type: 'text',
  title: 'O que você mais gostaria de aprender para evitar gastos desnecessários?',
  next: 'metodo_rnf',
  options: [
    o('materiais', 'Escolher os materiais essenciais', { effects: { preferredTopic: 'materiais_essenciais' } }),
    o('adubos', 'Utilizar adubos adequadamente', { effects: { preferredTopic: 'adubo_correto' } }),
    o('erros', 'Evitar erros que possam prejudicar minhas plantas', { effects: { preferredTopic: 'evitar_erros' } }),
    o('recursos', 'Aproveitar melhor os recursos que já possuo', { effects: { preferredTopic: 'aproveitar_recursos' } }),
  ],
});

node({
  id: 'q12_profundidade',
  phase: 'personalizacao',
  type: 'text',
  title: 'Qual assunto você gostaria de explorar com mais profundidade?',
  next: 'metodo_rnf',
  options: [
    o('floracao', 'Técnicas de floração', { effects: { preferredTopic: 'floracao' } }),
    o('nutricao', 'Nutrição e adubação', { effects: { preferredTopic: 'nutricao' } }),
    o('multiplicacao', 'Multiplicação de orquídeas', { effects: { preferredTopic: 'multiplicacao' } }),
    o('variedades', 'Cultivo de diferentes variedades', { effects: { preferredTopic: 'variedades' } }),
    o('recuperacao', 'Recuperação e prevenção de problemas', { effects: { preferredTopic: 'recuperacao' } }),
  ],
});

// ---------------------------------------------------------------------------
// APRESENTAÇÃO DO MÉTODO RNF
// ---------------------------------------------------------------------------

node({
  id: 'metodo_rnf',
  phase: 'metodo',
  type: 'method',
  ctaLabel: 'QUERO CONHECER MEU PLANO',
  next: 'q13',
});

// ---------------------------------------------------------------------------
// PERGUNTA 13 — comprometimento
// ---------------------------------------------------------------------------

node({
  id: 'q13',
  phase: 'comprometimento',
  type: 'text',
  title: 'Quando você gostaria de começar a colocar esses conhecimentos em prática?',
  next: 'construindo',
  options: [
    o('hoje', 'Hoje mesmo!', { effects: { purchaseReadiness: 'hoje' } }),
    o('dias', 'Nos próximos dias', { effects: { purchaseReadiness: 'proximos_dias' } }),
    o('orientacao', 'Assim que encontrar uma orientação adequada', { effects: { purchaseReadiness: 'aguardando_orientacao' } }),
    o('pesquisando', 'Por enquanto, estou apenas pesquisando', { effects: { purchaseReadiness: 'pesquisando' } }),
  ],
});

// ---------------------------------------------------------------------------
// TRANSIÇÃO — construção do plano
// ---------------------------------------------------------------------------

node({
  id: 'construindo',
  phase: 'transicao',
  type: 'transition',
  tasks: [
    'Identificando seu objetivo de cultivo...',
    'Considerando sua experiência e seu ambiente...',
    'Selecionando suas prioridades de aprendizado...',
    'Organizando seu plano de cuidados...',
  ],
});

export const START_NODE = 'q1';
export const TOTAL_QUESTIONS = 13;
