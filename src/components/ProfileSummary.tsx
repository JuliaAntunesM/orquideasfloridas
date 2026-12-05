import { PRIORITY_LABEL, valueLabel } from '../data/journeys';
import { CONDITION_LABEL } from '../data/journeys';
import { FREE_TIPS, DEFAULT_TIP } from '../data/resultTemplates';
import { StickyCTA } from './StickyCTA';
import type { QuizProfile } from '../types/quiz';

interface Props {
  profile: QuizProfile;
  onContinue: () => void;
}

const ICONS: Record<string, JSX.Element> = {
  flower: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="3"/><path d="M12 11v9M12 15c-3-1-5 0-6 2M12 15c3-1 5 0 6 2"/></svg>
  ),
  leaf: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16z"/><path d="M4 20c4-6 8-10 12-12"/></svg>
  ),
  home: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>
  ),
  book: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19a2 2 0 012-2h13"/></svg>
  ),
  pot: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9h12l-1.5 11h-9z"/><path d="M5 6h14v3H5z"/></svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9L6.6 20l1-6.1L3.2 9.5l6.1-.9z"/></svg>
  ),
};

/** Tela de revelação intermediária do perfil (após a pergunta 8). */
export function ProfileSummary({ profile, onContinue }: Props) {
  const rows: { icon: string; label: string; value: string }[] = [];

  if (profile.initialCondition) {
    rows.push({ icon: 'flower', label: 'Situação atual', value: CONDITION_LABEL[profile.initialCondition] });
  }
  if (profile.desiredImprovement) {
    rows.push({ icon: 'star', label: 'Principal objetivo', value: valueLabel(profile.desiredImprovement) });
  }
  if (profile.experienceLevel) {
    rows.push({ icon: 'leaf', label: 'Experiência', value: valueLabel(profile.experienceLevel) });
  }
  if (profile.orchidQuantity) {
    rows.push({ icon: 'pot', label: 'Quantidade', value: valueLabel(profile.orchidQuantity) });
  }
  if (profile.cultivationEnvironment) {
    rows.push({ icon: 'home', label: 'Ambiente', value: valueLabel(profile.cultivationEnvironment) });
  }
  if (profile.learningPriority) {
    rows.push({ icon: 'book', label: 'Prioridade de aprendizado', value: PRIORITY_LABEL[profile.learningPriority] });
  }

  const tip = FREE_TIPS[profile.specificProblem ?? ''] ?? DEFAULT_TIP;

  return (
    <div className="screen-enter">
      <h1 className="text-center font-display text-[24px] sm:text-[28px] font-semibold leading-tight text-forest">
        Já conhecemos melhor seu momento de cultivo!
      </h1>
      <p className="mt-1.5 text-center text-[15px] text-ink">
        Veja o que descobrimos a partir das suas respostas.
      </p>

      <div className="mt-3 rounded-2xl border border-line bg-white p-3.5 shadow-sm">
        <dl className="flex flex-col gap-2">
          {rows.map((r) => (
            <div key={r.label} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage text-forest" aria-hidden="true">
                {ICONS[r.icon]}
              </span>
              <div>
                <dt className="text-[12px] font-medium uppercase tracking-wide text-ink">{r.label}</dt>
                <dd className="text-[15px] font-medium leading-snug text-forest">{r.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>

      <p className="mt-2.5 rounded-2xl bg-sage/70 px-4 py-2.5 text-[14px] leading-relaxed text-forest">
        {tip}
      </p>

      <p className="mt-3 text-center text-[14px] text-ink">
        Agora vamos entender o que você deseja conquistar para organizar seu plano de aprendizado.
      </p>

      <StickyCTA label="DEFINIR MEUS OBJETIVOS" onClick={onContinue} />
    </div>
  );
}
