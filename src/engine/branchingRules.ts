import type {
  DynamicText,
  NextRef,
  ProfileCondition,
  QuizNode,
  QuizOption,
  QuizProfile,
} from '../types/quiz';

/** Avalia uma condição simples sobre o perfil derivado. */
export function matchesCondition(
  cond: ProfileCondition,
  profile: QuizProfile,
): boolean {
  const value = profile[cond.field];
  if (cond.equals !== undefined) return value === cond.equals;
  if (cond.in !== undefined) return typeof value === 'string' && cond.in.includes(value);
  return false;
}

function matchesAll(
  when: ProfileCondition | ProfileCondition[],
  profile: QuizProfile,
): boolean {
  const list = Array.isArray(when) ? when : [when];
  return list.every((c) => matchesCondition(c, profile));
}

/**
 * Resolve um destino de navegação.
 * - string → id do nó;
 * - { cases, default } → primeira condição satisfeita vence.
 */
export function resolveNext(ref: NextRef | undefined, profile: QuizProfile): string | undefined {
  if (!ref) return undefined;
  if (typeof ref === 'string') return ref;
  for (const c of ref.cases) {
    if (matchesAll(c.when, profile)) return c.goto;
  }
  return ref.default;
}

/**
 * Resolve o próximo nó após uma resposta:
 * 1. aplica os efeitos das alternativas escolhidas ao perfil;
 * 2. usa o `next` da alternativa (seleção única) se existir;
 * 3. senão, o `next` do nó.
 *
 * Retorna o perfil resultante e o id do próximo nó.
 */
export function resolveAfterAnswer(
  node: QuizNode,
  selected: QuizOption[],
  profileBefore: QuizProfile,
): { profile: QuizProfile; nextNodeId?: string } {
  const profile: QuizProfile = { ...profileBefore };

  if (node.multiField) {
    // múltipla escolha: o campo recebe a lista de IDs selecionados
    (profile as Record<string, unknown>)[node.multiField] = selected.map((s) => s.id);
  } else {
    for (const opt of selected) {
      if (opt.effects) Object.assign(profile, opt.effects);
    }
  }

  const explicit = selected.find((s) => s.next !== undefined)?.next;
  const nextNodeId = resolveNext(explicit ?? node.next, profile);
  return { profile, nextNodeId };
}

/** Resolve texto dinâmico por condição inicial ou prioridade. */
export function resolveText(text: DynamicText | undefined, profile: QuizProfile): string {
  if (!text) return '';
  if (typeof text === 'string') return text;
  if (profile.learningPriority && text.byPriority?.[profile.learningPriority]) {
    return text.byPriority[profile.learningPriority]!;
  }
  if (profile.initialCondition && text.byCondition?.[profile.initialCondition]) {
    return text.byCondition[profile.initialCondition]!;
  }
  return text.default;
}
