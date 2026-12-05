import { OBJECTION_ARGUMENTS } from '../data/educationalMessages';
import {
  CONDITION_LABEL,
  PRIORITY_LABEL,
  valueLabel,
} from '../data/journeys';
import {
  DEFAULT_TIP,
  FREE_TIPS,
  RESULT_TEMPLATES,
} from '../data/resultTemplates';
import { OFFER } from '../config/offer';
import type { QuizProfile, QuizState, ResultData } from '../types/quiz';
import { deriveProfile } from './quizEngine';

const PRIORITY_TO_TEMPLATE = {
  floracao: 'floracao',
  manutencao: 'manutencao',
  recuperacao: 'recuperacao',
  colecao: 'colecao',
  iniciante: 'iniciante',
} as const;

/**
 * Monta o resultado personalizado a partir do perfil derivado.
 * O template vem da prioridade de aprendizado; os detalhes vêm das
 * respostas individuais (experiência, quantidade, ambiente, objeção,
 * motivação emocional, tema preferido).
 */
export function generateResult(state: QuizState): ResultData | undefined {
  const profile = deriveProfile(state);
  const priority = profile.learningPriority ?? 'iniciante';
  const template = RESULT_TEMPLATES[PRIORITY_TO_TEMPLATE[priority]];

  return {
    templateId: template.templateId,
    headline: template.headline,
    baseText: template.baseText,
    profileSummary: buildSummary(profile),
    freeTip: FREE_TIPS[profile.specificProblem ?? ''] ?? DEFAULT_TIP,
    trail: personalizeTrail(template.trail, profile),
    objectionArgument: profile.mainObjection
      ? OBJECTION_ARGUMENTS[profile.mainObjection]
      : '',
    personalNotes: buildPersonalNotes(profile),
    image: template.image,
    cta: template.cta,
    profileSlug: template.profileSlug,
  };
}

function buildSummary(profile: QuizProfile): ResultData['profileSummary'] {
  const rows: ResultData['profileSummary'] = [];
  if (profile.initialCondition) {
    rows.push({
      label: 'Situação atual',
      value: CONDITION_LABEL[profile.initialCondition],
      icon: 'flower',
    });
  }
  if (profile.learningPriority) {
    rows.push({
      label: 'Seu perfil',
      value: PRIORITY_LABEL[profile.learningPriority],
      icon: 'book',
    });
  }
  if (profile.experienceLevel) {
    rows.push({ label: 'Experiência', value: valueLabel(profile.experienceLevel), icon: 'leaf' });
  }
  if (profile.orchidQuantity) {
    rows.push({ label: 'Quantidade', value: valueLabel(profile.orchidQuantity), icon: 'pot' });
  }
  if (profile.cultivationEnvironment) {
    rows.push({ label: 'Ambiente', value: valueLabel(profile.cultivationEnvironment), icon: 'home' });
  }
  if (profile.visualGoal) {
    rows.push({ label: 'Seu objetivo', value: valueLabel(profile.visualGoal), icon: 'star' });
  }
  return rows;
}

/** Insere o tema preferido na trilha quando ele ainda não aparece. */
function personalizeTrail(trail: string[], profile: QuizProfile): string[] {
  const list = [...trail];
  if (profile.preferredTopic) {
    const topic = valueLabel(profile.preferredTopic);
    list.push(`Explorar ${topic} com mais profundidade`);
  }
  return list;
}

function buildPersonalNotes(profile: QuizProfile): string[] {
  const notes: string[] = [];

  if (profile.experienceLevel === 'menos_1_ano' || profile.experienceLevel === 'nenhuma') {
    notes.push('Seu plano começa pelos fundamentos, com explicações simples e passo a passo.');
  } else if (profile.experienceLevel === 'mais_5_anos') {
    notes.push('Com sua experiência, o plano destaca os assuntos que você deseja aprofundar.');
  }

  if (profile.orchidQuantity === '11_20' || profile.orchidQuantity === 'mais_20') {
    notes.push('Como você tem muitas plantas, incluímos organização de rotinas para cuidar de todas sem complicação.');
  }

  if (profile.mainObjection === 'gastos') {
    notes.push('Você vai aprender a escolher apenas os materiais essenciais, sem compras desnecessárias.');
  }
  if (profile.mainObjection === 'falta_tempo' && profile.studyRoutine) {
    notes.push(`O plano se encaixa na sua rotina: ${valueLabel(profile.studyRoutine)}.`);
  }

  if (profile.learningFormat) {
    notes.push(`Formato de aprendizado sugerido: ${valueLabel(profile.learningFormat)}.`);
  }

  if (profile.emotionalGoal === 'tranquilidade') {
    notes.push('O cultivo de orquídeas também é um momento seu — de calma, beleza e tranquilidade.');
  } else if (profile.emotionalGoal === 'orgulho') {
    notes.push('Poucas coisas se comparam ao orgulho de ver florescer aquilo que você cuidou.');
  }

  if (profile.cultivationEnvironment === 'dentro_casa') {
    notes.push('Incluímos orientações específicas para o cultivo dentro de casa.');
  } else if (profile.cultivationEnvironment === 'varanda') {
    notes.push('Incluímos orientações específicas para o cultivo em varandas.');
  } else if (profile.cultivationEnvironment === 'quintal') {
    notes.push('Incluímos orientações para cultivar orquídeas em áreas externas.');
  } else if (profile.cultivationEnvironment === 'orquidario') {
    notes.push('Incluímos orientações para organizar e aproveitar melhor o orquidário.');
  }

  if (profile.previousAttempts?.includes('nao_sei_comecar')) {
    notes.push('Você não precisa adivinhar por onde começar — o plano mostra o caminho em ordem.');
  } else if (profile.previousAttempts && profile.previousAttempts.length >= 3) {
    notes.push('Você já tentou várias alternativas — o plano organiza os cuidados na sequência certa.');
  }

  return notes;
}

/** Monta a URL da oferta com o slug do perfil (sem dados pessoais). */
export function buildOfferUrl(result: ResultData): string {
  const base = OFFER.externalUrl || '/oferta';
  const sep = base.includes('?') ? '&' : '?';
  return `${base}${sep}perfil=${result.profileSlug}`;
}
