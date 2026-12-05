export function ProgressBar({ percent }: { percent: number }) {
  return (
    <div
      className="h-2 w-full rounded-full bg-sage overflow-hidden"
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Progresso do quiz"
    >
      <div
        className="h-full rounded-full bg-orchid transition-all duration-500 ease-out"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
