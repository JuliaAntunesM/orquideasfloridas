import { describe, expect, it } from 'vitest';
import { QUESTIONS, TOTAL_QUESTIONS } from '../data/questions';
import {
  advanceScreen,
  answeredCount,
  applyAnswer,
  createInitialState,
  currentNodeId,
  deriveProfile,
  findBrokenEdges,
  goBack,
  isQuestionNode,
  reachableNodes,
} from '../engine/quizEngine';
import { generateResult, buildOfferUrl } from '../engine/resultGenerator';
import { progressPercent } from '../engine/progressCalculator';
import type { QuizState } from '../types/quiz';

// ---------------------------------------------------------------------------
// Simulador de jornada
// ---------------------------------------------------------------------------

type Picks = Record<string, string | string[]>;

/**
 * Percorre o quiz aplicando as escolhas por ID de nó.
 * Telas intermediárias são avançadas automaticamente.
 * Retorna o estado final (deve terminar em 'construindo').
 */
function simulate(picks: Picks, initial?: QuizState): QuizState {
  let state = initial ?? createInitialState();
  const seen = new Set<string>();
  for (let guard = 0; guard < 200; guard++) {
    const nodeId = currentNodeId(state);
    const node = QUESTIONS[nodeId];
    if (!node) throw new Error(`nó inexistente: ${nodeId}`);
    if (node.type === 'transition') return state;

    if (isQuestionNode(node)) {
      if (seen.has(nodeId)) throw new Error(`ciclo detectado em ${nodeId}`);
      seen.add(nodeId);
      const pick = picks[nodeId];
      if (!pick) throw new Error(`falta escolha para ${nodeId} (${node.title})`);
      const before = state.path.length;
      state = applyAnswer(state, Array.isArray(pick) ? pick : [pick]);
      if (state.path.length !== before + 1) {
        throw new Error(`resposta em ${nodeId} não avançou`);
      }
    } else {
      const before = state.path.length;
      state = advanceScreen(state);
      if (state.path.length !== before + 1) throw new Error(`tela ${nodeId} não avançou`);
    }
  }
  throw new Error('jornada não terminou (possível ciclo infinito)');
}

// ---------------------------------------------------------------------------
// Integridade do grafo
// ---------------------------------------------------------------------------

describe('grafo de perguntas', () => {
  it('não possui destinos quebrados', () => {
    expect(findBrokenEdges()).toEqual([]);
  });

  it('todos os nós são alcançáveis a partir de q1', () => {
    const reachable = reachableNodes();
    const unreachable = Object.keys(QUESTIONS).filter((id) => !reachable.has(id));
    expect(unreachable).toEqual([]);
  });

  it('toda jornada completa tem exatamente 13 perguntas respondidas', () => {
    const journeys: Picks[] = [
      { q1: 'floridas', q2a: 'duracao', q3a_duracao: 'quando_regar', q4: '1_3', q5: '2_5', q6: 'varanda', q7_varanda: 'sol_manha', q8m: 'rotina', q9m: 'duradouras', q10_manutencao: 'orgulho', q11: 'experiencia', q12_aprender: 'todos', q13: 'hoje' },
      { q1: 'sem_flores', q2b: 'mais_1a', q3b_tentativas: ['adubos', 'receitas'], q4: '1_3', q5: '2_5', q6: 'varanda', q7_varanda: 'sol_manha', q8f_adubo: 'as_vezes', q9f: 'abundantes', q10_flores: 'alegria', q11: 'tempo', q12_tempo: 'minutos', q13: 'hoje' },
      { q1: 'enfraquecidas', q2c: 'folhas', q3c_folhas: 'vezes_semana', q4: '1_3', q5: '2_5', q6: 'varanda', q7_varanda: 'sol_manha', q8r_substrato: 'observo', q9r: 'folhas_raizes', q10_saude: 'feliz', q11: 'confusas', q12_aprender: 'guia', q13: 'dias' },
      { q1: 'mista', q2d: 'reflorecer', q3d_floracao: '3_6', q4: '1_3', q5: '2_5', q6: 'varanda', q7_varanda: 'sol_manha', q8f_adubo: 'duvidas', q9f: 'fortes', q10_flores: 'orgulho', q11: 'gastos', q12_economia: 'materiais', q13: 'orientacao' },
      { q1: 'iniciante', q2e: 'primeira', q3e_primeira: 'regar', q4i: 'nunca', q5i: 'uma', q6i: 'dentro_casa', q7_casa: 'luz_indireta', q8i: 'rotina', q9i: 'primeira', q10_hobby: 'crescer', q11: 'digital', q12_formato: 'videos', q13: 'pesquisando' },
    ];
    for (const picks of journeys) {
      const state = simulate(picks);
      expect(answeredCount(state)).toBe(TOTAL_QUESTIONS);
    }
  });
});

// ---------------------------------------------------------------------------
// Cenários de ramificação
// ---------------------------------------------------------------------------

describe('ramificações', () => {
  it('cenário 1: floridas + prolongar flores → manutenção, sem perguntar tempo sem flores', () => {
    const state = simulate({
      q1: 'floridas', q2a: 'duracao', q3a_duracao: 'lugar_vaso',
      q4: '3_5', q5: '6_10', q6: 'dentro_casa', q7_casa: 'luz_indireta',
      q8m: 'rotina', q9m: 'saudaveis', q10_manutencao: 'beleza',
      q11: 'aprofundar', q12_profundidade: 'floracao', q13: 'hoje',
    });
    expect(state.path).not.toContain('q2b');
    expect(state.path).toContain('q3a_duracao');
    const profile = deriveProfile(state);
    expect(profile.learningPriority).toBe('manutencao');
    expect(generateResult(state)?.templateId).toBe('manutencao');
  });

  it('cenário 2: floridas + mudas → coleção e multiplicação', () => {
    const state = simulate({
      q1: 'floridas', q2a: 'mudas', q3a_mudas: 'nao_sei_fazer',
      q4: 'menos_1', q5: '2_5', q6: 'varanda', q7_varanda: 'sem_sol',
      q8c: 'organizar', q9c: 'mudinhas', q10_colecao: 'cultivadas',
      q11: 'experiencia', q12_aprender: 'videoaulas', q13: 'dias',
    });
    const profile = deriveProfile(state);
    expect(profile.initialCondition).toBe('floridas');
    expect(profile.learningPriority).toBe('colecao');
    expect(generateResult(state)?.templateId).toBe('colecao');
  });

  it('cenário 3: sem flores há mais de 1 ano → floração, pergunta tentativas anteriores', () => {
    const state = simulate({
      q1: 'sem_flores', q2b: 'mais_1a', q3b_tentativas: ['adubos', 'mudar_local'],
      q4: '3_5', q5: '11_20', q6: 'quintal', q7_quintal: 'sombrite',
      q8f_adubo: 'caseiras', q9f: 'abundantes', q10_flores: 'paz',
      q11: 'confusas', q12_aprender: 'todos', q13: 'hoje',
    });
    expect(state.path).toContain('q3b_tentativas');
    const profile = deriveProfile(state);
    expect(profile.learningPriority).toBe('floracao');
    expect(profile.floweringInterval).toBe('mais_de_1_ano');
    expect(profile.previousAttempts).toEqual(['adubos', 'mudar_local']);
    expect(generateResult(state)?.templateId).toBe('floracao');
  });

  it('cenário 4: flores caíram recentemente → pergunta sobre pós-floração', () => {
    const state = simulate({
      q1: 'sem_flores', q2b: 'recente', q3b_recente: 'corto_haste',
      q4: '1_3', q5: '2_5', q6: 'varanda', q7_varanda: 'sol_manha',
      q8f_adubo: 'nao_adubo', q9f: 'cantinho', q10_flores: 'orgulho',
      q11: 'tempo', q12_tempo: 'fds', q13: 'dias',
    });
    expect(state.path).toContain('q3b_recente');
    expect(state.path).not.toContain('q3b_tentativas');
    expect(deriveProfile(state).floweringInterval).toBe('recente');
  });

  it('cenário 5: folhas amarelas → pergunta sobre rega, resultado recuperação', () => {
    const state = simulate({
      q1: 'enfraquecidas', q2c: 'folhas', q3c_folhas: 'diariamente',
      q4: 'menos_1', q5: 'uma', q6: 'dentro_casa', q7_casa: 'pouca_luz',
      q8r_substrato: 'nunca', q9r: 'recuperadas', q10_saude: 'aliviada',
      q11: 'experiencia', q12_aprender: 'guia', q13: 'hoje',
    });
    expect(state.path).toContain('q3c_folhas');
    const profile = deriveProfile(state);
    expect(profile.specificProblem).toBe('folhas_amarelas');
    expect(profile.learningPriority).toBe('recuperacao');
    expect(generateResult(state)?.templateId).toBe('recuperacao');
  });

  it('cenário 6: raízes enfraquecidas → pergunta sobre raízes/substrato, recuperação', () => {
    const state = simulate({
      q1: 'enfraquecidas', q2c: 'raizes', q3c_raizes: 'dificuldade',
      q4: '1_3', q5: '2_5', q6: 'varanda', q7_varanda: 'sol_tarde',
      q8r: 'observo', q9r: 'fortes', q10_flores: 'alegria',
      q11: 'gastos', q12_economia: 'erros', q13: 'hoje',
    });
    expect(state.path).toContain('q3c_raizes');
    expect(deriveProfile(state).specificProblem).toBe('raizes_problemas');
    expect(generateResult(state)?.templateId).toBe('recuperacao');
  });

  it('cenário 7: possíveis pragas → pergunta sobre sinais, sem diagnóstico automático', () => {
    const state = simulate({
      q1: 'enfraquecidas', q2c: 'pragas', q3c_pragas: 'manchas',
      q4: '1_3', q5: '2_5', q6: 'varios', q7_varios: 'luz',
      q8r: 'produtos', q9r: 'folhas_raizes', q10_saude: 'confiante',
      q11: 'confusas', q12_aprender: 'calendarios', q13: 'dias',
    });
    expect(state.path).toContain('q3c_pragas');
    const result = generateResult(state)!;
    expect(result.templateId).toBe('recuperacao');
    expect(result.freeTip).toContain('identificar');
  });

  it('cenário 8: coleção mista + prioridade floração → resultado floração mantendo condição mista', () => {
    const state = simulate({
      q1: 'mista', q2d: 'reflorecer', q3d_floracao: 'mais_6',
      q4: '3_5', q5: '11_20', q6: 'orquidario', q7_orquidario: 'espaco',
      q8f_adubo: 'duvidas', q9f: 'variedades', q10_flores: 'alegria',
      q11: 'aprofundar', q12_profundidade: 'floracao', q13: 'hoje',
    });
    const profile = deriveProfile(state);
    expect(profile.initialCondition).toBe('mista');
    expect(profile.learningPriority).toBe('floracao');
    expect(generateResult(state)?.templateId).toBe('floracao');
  });

  it('cenário 9: iniciante nunca vê perguntas sobre plantas existentes', () => {
    const state = simulate({
      q1: 'iniciante', q2e: 'hobby', q3e_hobby: 'paz',
      q4i: 'algumas', q5i: 'duas_tres', q6i: 'orquidario', q7i_orquidario: 'planejando',
      q8i: 'escolher', q9i: 'cantinho', q10_hobby: 'lazer',
      q11: 'digital', q12_formato: 'guias', q13: 'pesquisando',
    });
    expect(state.path).not.toContain('q2b');
    expect(state.path).not.toContain('q2c');
    expect(state.path).not.toContain('q4');
    expect(state.path).toContain('q7i_orquidario');
    const profile = deriveProfile(state);
    expect(profile.learningPriority).toBe('iniciante');
    expect(generateResult(state)?.templateId).toBe('iniciante');
  });

  it('cenário 10: mudar a resposta da pergunta 1 descarta respostas incompatíveis', () => {
    let state = createInitialState();
    state = applyAnswer(state, ['sem_flores']);
    state = applyAnswer(state, ['mais_1a']); // floweringInterval = mais_de_1_ano
    state = goBack(state);
    state = goBack(state); // volta para q1
    expect(currentNodeId(state)).toBe('q1');
    state = applyAnswer(state, ['floridas']);
    state = applyAnswer(state, ['duracao']);
    const profile = deriveProfile(state);
    expect(profile.initialCondition).toBe('floridas');
    expect(profile.learningPriority).toBe('manutencao');
    expect(profile.floweringInterval).toBeUndefined();
  });

  it('cenário 13: quem está "apenas pesquisando" recebe o resultado completo', () => {
    const state = simulate({
      q1: 'floridas', q2a: 'duracao', q3a_duracao: 'sem_duvidas',
      q4: 'mais_5', q5: '2_5', q6: 'dentro_casa', q7_casa: 'luz_indireta',
      q8m: 'rotina', q9m: 'duradouras', q10_manutencao: 'beleza',
      q11: 'aprofundar', q12_profundidade: 'variedades', q13: 'pesquisando',
    });
    const profile = deriveProfile(state);
    expect(profile.purchaseReadiness).toBe('pesquisando');
    const result = generateResult(state)!;
    expect(result.trail.length).toBeGreaterThanOrEqual(5);
    expect(result.cta.length).toBeGreaterThan(0);
  });

  it('cenário 14: anúncio de adubação + desejo de recuperação → prioridade recuperacao, campanha preservada', () => {
    const initial = createInitialState({}, 'adubacao');
    const state = simulate(
      {
        q1: 'enfraquecidas', q2c: 'raizes', q3c_raizes: 'nunca',
        q4: '1_3', q5: '2_5', q6: 'varanda', q7_varanda: 'sol_manha',
        q8r: 'nao_sei', q9r: 'recuperadas', q10_saude: 'feliz',
        q11: 'gastos', q12_economia: 'materiais', q13: 'hoje',
      },
      initial,
    );
    const profile = deriveProfile(state);
    expect(profile.entryCampaign).toBe('adubacao');
    expect(profile.learningPriority).toBe('recuperacao');
  });
});

// ---------------------------------------------------------------------------
// Progresso
// ---------------------------------------------------------------------------

describe('barra de progresso', () => {
  it('conta apenas perguntas respondidas, não telas intermediárias', () => {
    let state = createInitialState();
    expect(progressPercent(state)).toBe(0);
    state = applyAnswer(state, ['floridas']); // 1/13
    state = applyAnswer(state, ['duracao']); // 2/13
    state = applyAnswer(state, ['quando_regar']); // 3/13
    // agora está na tela educativa inter_a — progresso não pode mudar
    expect(currentNodeId(state)).toBe('inter_a');
    const before = progressPercent(state);
    state = advanceScreen(state); // vai para q4
    expect(progressPercent(state)).toBe(before); // ainda 3/13
    state = applyAnswer(state, ['1_3']); // 4/13 ≈ 31%
    expect(progressPercent(state)).toBe(31);
  });
});

// ---------------------------------------------------------------------------
// Resultado e oferta
// ---------------------------------------------------------------------------

describe('resultado', () => {
  it('gera URL de oferta apenas com o slug do perfil', () => {
    const url = buildOfferUrl({
      templateId: 'floracao', headline: '', baseText: '', profileSummary: [],
      freeTip: '', trail: [], objectionArgument: '', personalNotes: [],
      image: '', cta: '', profileSlug: 'floracao',
    });
    expect(url).toBe('/oferta?perfil=floracao');
  });

  it('o tema preferido entra na trilha personalizada', () => {
    const state = simulate({
      q1: 'floridas', q2a: 'novas_floracoes', q3a_floracoes: 'rotina',
      q4: 'mais_5', q5: '2_5', q6: 'varanda', q7_varanda: 'sol_manha',
      q8f_adubo: 'especificos', q9f: 'fortes', q10_flores: 'alegria',
      q11: 'aprofundar', q12_profundidade: 'multiplicacao', q13: 'hoje',
    });
    const result = generateResult(state)!;
    expect(result.trail.join(' ')).toContain('multiplicação');
  });
});
