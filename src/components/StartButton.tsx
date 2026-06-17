interface StartButtonProps {
  onClick: () => void;
  label?: string;
}

export function StartButton({ onClick, label = "START" }: StartButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="animate-fade-in-delay-1 group relative cursor-pointer rounded-2xl border border-amber-400/40 bg-gradient-to-b from-amber-500 to-amber-600 px-[clamp(3rem,8vw,5.5rem)] py-[clamp(1rem,2.5vh,1.5rem)] text-[clamp(1.25rem,2.5vw,2rem)] font-bold uppercase tracking-[0.3em] text-black shadow-[0_0_30px_rgba(245,158,11,0.25)] transition-all duration-300 ease-out hover:scale-105 hover:border-amber-300/60 hover:shadow-[0_0_50px_rgba(245,158,11,0.45)] active:scale-[1.02]"
    >
      <span className="relative z-10">{label}</span>
      <span
        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />
    </button>
  );
}
