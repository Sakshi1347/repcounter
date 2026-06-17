interface TimerDisplayProps {
  time: string;
  label?: string;
}

export function TimerDisplay({ time, label = "Remaining Time" }: TimerDisplayProps) {
  return (
    <div className="flex flex-col items-center text-center" aria-label="Countdown timer">
      <time
        className="font-mono text-[clamp(3.5rem,8vw,7rem)] font-bold leading-none tracking-tight text-white tabular-nums"
        dateTime={`PT${time.replace(":", "M")}S`}
      >
        {time}
      </time>
      <p className="mt-2 text-[clamp(0.75rem,1.2vw,1rem)] font-semibold uppercase tracking-[0.25em] text-white/60">
        {label}
      </p>
    </div>
  );
}
