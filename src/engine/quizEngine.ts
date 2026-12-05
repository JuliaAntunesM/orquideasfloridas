import { QUESTIONS, START_NODE } from '../data/questions';
import type {
  NodeAnswer,
  QuizNode,
  QuizProfile,
  QuizState,
} from '../types/quiz';
import { resolveAfterAnswer } from './branchingRules';

export const QUIZ_VERSION = 1;

// ---------------------------------------------------------------------------
// Estado inicial e restauração
// ---------------------------------------------------------------------------

export function createInitialState(
  utmParameters: Record<string, string> = {},
  entryCampaign?: string,
): QuizState {
  return {
    version: QUIZ_VERSION,
    path: [START_NODE],
    answers: {},
    completed: false,
    utmParameters,
    entryCampaign,
    startedAt: Date.now(),
  };
}

export function getNode(id: string): QuizNode | undefined {
  return QUESTIONS[id];
}

export function currentNodeId(state: QuizState): string {
  return state.path[state.path.length - 1];
}

export function currentNode(state: QuizState): QuizNode {
  return QUESTIONS[currentNodeId(state)];
}

// ---------------------------------------------------------------------------
// Derivação do perfil — a fonte da verdade é o caminho + respostas válidas
// ---------------------------------------------------------------------------

/**
 * Reconstrói o perfil aplicando, em ordem, os efeitos das respostas dos
 * nós que fazem parte do caminho atual. Respostas de nós removidos do
 * caminho (por exemplo, após voltar e mudar a pergunta 1) são ignoradas.
 */
export function deriveProfile(state: QuizState): QuizProfile {
  const profile: QuizProfile = {};
  for (const nodeId of state.path) {
    const node = QUESTIONS[nodeId];
    const answer = state.answers[nodeId];
    if (!node || !answer || !node.options) continue;

    if (node.multiField) {
      (profile as Record<string, unknown>)[node.multiField] = [...answer.optionIds];
      continue;
    }

    for (const optId of answer.optionIds) {
      const opt = node.options.find((x) => x.id === optId);
      if (opt?.effects) Object.assign(profile, opt.effects);
    }
  }
  if (state.entryCampaign) profile.entryCampaign = state.entryCampaign;
  return profile;
}

// ---------------------------------------------------------------------------
// Navegação
// ---------------------------------------------------------------------------

function optionsOf(node: QuizNode, optionIds: string[]) {
  return (node.options ?? []).filter((op) => optionIds.includes(op.id));
}

/**
 * Registra a resposta do nó atual e avança.
 * - Se o nó já tem resposta e o caminho continua além dele, o caminho é
 *   truncado naquele ponto (respostas posteriores deixam de valer).
 * - Idempotente contra duplo clique: re-responder o nó atual com a mesma
 *   seleção apenas recalcula o próximo passo.
 */
export function applyAnswer(state: QuizState, optionIds: string[], forNodeId?: string): QuizState {
  const nodeId = currentNodeId(state);
  // Deduplicação: se o nó já avançou (duplo clique/evento repetido), ignora.
  if (forNodeId !== undefined && forNodeId !== nodeId) return state;
  const node = QUESTIONS[nodeId];
  if (!node?.options?.length) return state;
  if (optionIds.length === 0) return state;

  const selected = optionsOf(node, optionIds);
  if (selected.length === 0) return state;

  const answers: Record<string, NodeAnswer> = {
    ...state.answers,
    [nodeId]: { nodeId, optionIds: [...optionIds], answeredAt: Date.now() },
  };

  const profile = deriveProfile({ ...state, answers });
  const { nextNodeId } = resolveAfterAnswer(node, selected, profile);
  if (!nextNodeId || !QUESTIONS[nextNodeId]) return { ...state, answers };

  return { ...state, answers, path: [...state.path, nextNodeId] };
}

/**
 * Avança a partir de uma tela não respondida (educativa, perfil, método…).
 */
export function advanceScreen(state: QuizState): QuizState {
  const nodeId = currentNodeId(state);
  const node = QUESTIONS[nodeId];
  if (!node?.next) return state;
  const profile = deriveProfile(state);
  const nextId =
    typeof node.next === 'string'
      ? node.next
      : resolveAfterAnswer(node, [], profile).nextNodeId;
  if (!nextId || !QUESTIONS[nextId]) return state;
  return { ...state, path: [...state.path, nextId] };
}

/** Volta para a tela anterior do caminho. */
export function goBack(state: QuizState): QuizState {
  if (state.path.length <= 1) return state;
  return { ...state, path: state.path.slice(0, -1), completed: false };
}

/** Marca o quiz como concluído (ao fim da tela de transição). */
export function completeQuiz(state: QuizState): QuizState {
  return { ...state, completed: true };
}

export function isQuestionNode(node: QuizNode | undefined): boolean {
  return !!node && (node.type === 'visual' || node.type === 'text' || node.type === 'multi');
}

/** Quantidade de perguntas efetivamente respondidas no caminho atual. */
export function answeredCount(state: QuizState): number {
  return state.path.filter((id) => {
    const n = QUESTIONS[id];
    return isQuestionNode(n) && state.answers[id];
  }).length;
}

// ---------------------------------------------------------------------------
// Validação do grafo (usada nos testes)
// ---------------------------------------------------------------------------

export function collectNextRefs(): { from: string; to: string }[] {
  const edges: { from: string; to: string }[] = [];
  for (const node of Object.values(QUESTIONS)) {
    const refs: (string | { cases: { goto: string }[]; default: string })[] = [];
    if (node.next) refs.push(node.next as never);
    for (const op of node.options ?? []) if (op.next) refs.push(op.next as never);
    for (const ref of refs) {
      if (typeof ref === 'string') edges.push({ from: node.id, to: ref });
      else {
        for (const c of ref.cases) edges.push({ from: node.id, to: c.goto });
        edges.push({ from: node.id, to: ref.default });
      }
    }
  }
  return edges;
}

/** Todos os destinos apontam para nós existentes? */
export function findBrokenEdges(): { from: string; to: string }[] {
  return collectNextRefs().filter((e) => !QUESTIONS[e.to]);
}

/** Nós alcançáveis a partir do início (grafo dirigido). */
export function reachableNodes(): Set<string> {
  const seen = new Set<string>([START_NODE]);
  const queue = [START_NODE];
  const edges = collectNextRefs();
  while (queue.length) {
    const cur = queue.pop()!;
    for (const e of edges.filter((x) => x.from === cur)) {
      if (!seen.has(e.to)) {
        seen.add(e.to);
        queue.push(e.to);
      }
    }
  }
  return seen;
}
