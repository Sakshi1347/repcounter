interface RepCounterProps {
  count: number;
  label?: string;
}

export function RepCounter({ count, label = "REPS" }: RepCounterProps) {
  return (
    <div
      className="animate-fade-in-delay-3 flex flex-col items-center text-center"
      aria-label="Repetition count"
      aria-live="polite"
    >
      <p
        className="text-glow-green font-mono text-[clamp(5rem,12vw,11rem)] font-black leading-none tracking-tight text-neon-green tabular-nums"
        role="status"
      >
        {count}
      </p>
      <p className="mt-2 text-[clamp(1rem,1.8vw,1.375rem)] font-bold uppercase tracking-[0.35em] text-white">
        {label}
      </p>
    </div>
  );
}
