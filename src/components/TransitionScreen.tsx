import { useEffect, useState } from 'react';
import { OrchidMark } from './Logo';

interface Props {
  tasks: string[];
  /** Chamado quando a construção do plano termina. */
  onDone: () => void;
}

/**
 * Transição de construção do plano. A animação acompanha as tarefas
 * reais — é uma transição curta e honesta, sem análise simulada.
 */
export function TransitionScreen({ tasks, onDone }: Props) {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (step < tasks.length) {
      const t = setTimeout(() => setStep((s) => s + 1), 700);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setDone(true), 400);
    return () => clearTimeout(t);
  }, [step, tasks.length]);

  useEffect(() => {
    if (done) {
      const t = setTimeout(onDone, 900);
      return () => clearTimeout(t);
    }
  }, [done, onDone]);

  return (
    <div className="screen-enter flex flex-col items-center pt-10 text-center">
      <div className={done ? '' : 'animate-pulse'}>
        <OrchidMark className="h-16 w-16" />
      </div>

      {!done ? (
        <>
          <h1 className="mt-6 font-display text-[26px] font-semibold text-forest">
            Organizando seu Plano Orquídeas Floridas...
          </h1>
          <ul className="mt-8 flex w-full max-w-[380px] flex-col gap-3 text-left">
            {tasks.map((task, i) => (
              <li
                key={task}
                className={`flex items-center gap-3 text-[15px] transition-opacity ${
                  i < step ? 'text-forest' : i === step ? 'text-forest' : 'text-ink/40'
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                    i < step ? 'border-forest bg-forest' : 'border-line'
                  }`}
                  aria-hidden="true"
                >
                  {i < step && (
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </span>
                {task}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <h1 className="mt-6 font-display text-[30px] font-semibold text-forest">
          Seu plano está pronto!
        </h1>
      )}
    </div>
  );
}
