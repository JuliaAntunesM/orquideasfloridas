import type { QuizProfile } from '../types/quiz';

interface Props {
  profile: QuizProfile;
  onContinue: () => void;
}

interface Week {
  icon: string;
  title: string;
  text: string;
}

/**
 * Linha do tempo de aprendizado — 4 semanas com ênfase adaptada ao perfil.
 * É uma organização didática, não uma promessa de evolução biológica.
 */
export function LearningTimeline({ profile, onContinue }: Props) {
  const weeks = buildWeeks(profile);

  return (
    <div className="screen-enter">
      <h1 className="font-display text-[26px] sm:text-[30px] font-semibold leading-tight text-forest">
        Imagine cuidar das suas orquídeas com muito mais segurança daqui a 30 dias.
      </h1>
      <p className="mt-3 text-[16px] leading-relaxed text-ink">
        Pequenos aprendizados podem transformar a maneira como você cuida das suas plantas.
      </p>

      <ol className="relative mt-7 flex flex-col gap-5 border-l-2 border-line pl-6">
        {weeks.map((w, i) => (
          <li key={w.title} className="relative">
            <span
              className="absolute -left-[35px] flex h-7 w-7 items-center justify-center rounded-full bg-orchid text-[13px] font-bold text-white"
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <h2 className="text-[17px] font-semibold text-forest">
              Semana {i + 1} — {w.title}
            </h2>
            <p className="mt-1 text-[15px] leading-relaxed text-ink">{w.text}</p>
          </li>
        ))}
      </ol>

      <p className="mt-6 rounded-2xl bg-sage/70 px-4 py-3 text-[13px] leading-relaxed text-ink">
        Esta é uma sugestão de organização do aprendizado. O crescimento e a
        floração dependem da espécie e das condições de cultivo.
      </p>

      <button
        type="button"
        onClick={onContinue}
        className="mt-6 min-h-[52px] w-full rounded-2xl bg-forest px-6 text-[17px] font-semibold text-white transition-colors hover:bg-forest/90"
      >
        QUERO ALCANÇAR MEU OBJETIVO
      </button>
    </div>
  );
}

function buildWeeks(profile: QuizProfile): Week[] {
  const conhecer: Week = {
    icon: 'leaf',
    title: 'Conhecer',
    text:
      profile.learningPriority === 'iniciante'
        ? 'Aprender a escolher uma orquídea saudável e entender suas necessidades básicas.'
        : 'Aprender a reconhecer as necessidades das suas orquídeas e entender suas condições de cultivo.',
  };

  const recuperar: Week = {
    icon: 'heart',
    title: 'Recuperar',
    text: 'Aprender a identificar dificuldades, observar folhas e raízes e conhecer os principais cuidados de recuperação e prevenção.',
  };

  const nutrir: Week = {
    icon: 'drop',
    title: 'Nutrir',
    text: 'Aprender sobre rega, luminosidade, substratos e adubação adequada.',
  };

  const florescer: Week = {
    icon: 'flower',
    title: 'Florescer',
    text: 'Conhecer os cuidados que favorecem o desenvolvimento saudável e os ciclos naturais de floração.',
  };

  switch (profile.learningPriority) {
    case 'manutencao':
      return [
        conhecer,
        { ...nutrir, text: 'Aprender rega e nutrição adequadas durante a floração e após a queda das flores.' },
        { ...florescer, title: 'Manter', text: 'Organizar a rotina de cuidados para manter a beleza durante e depois da floração.' },
        { ...recuperar, title: 'Preparar', text: 'Preparar suas plantas para os próximos ciclos de floração.' },
      ];
    case 'recuperacao':
      return [conhecer, recuperar, nutrir, { ...florescer, text: 'Preparar plantas fortalecidas para futuros ciclos de floração.' }];
    case 'colecao':
      return [
        conhecer,
        { ...nutrir, title: 'Cultivar', text: 'Aprender os cuidados específicos de cada variedade da sua coleção.' },
        { ...recuperar, title: 'Multiplicar', text: 'Conhecer técnicas de multiplicação e organização do espaço de cultivo.' },
        { ...florescer, title: 'Desenvolver', text: 'Desenvolver sua coleção com confiança, ciclo após ciclo.' },
      ];
    case 'iniciante':
      return [
        { ...conhecer, text: 'Aprender a escolher sua primeira orquídea saudável e o lugar ideal para ela.' },
        { ...nutrir, text: 'Aprender o básico: luz, rega, vaso e substrato — sem complicação.' },
        { ...recuperar, title: 'Cuidar', text: 'Criar uma rotina simples de cuidados e aprender a observar sua planta.' },
        { ...florescer, text: 'Acompanhar o desenvolvimento da sua orquídea e entender seus ciclos.' },
      ];
    default:
      return [conhecer, recuperar, nutrir, florescer];
  }
}
