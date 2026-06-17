interface CompetitionHeaderProps {
  title: string;
}

export function CompetitionHeader({ title }: CompetitionHeaderProps) {
  return (
    <header className="animate-fade-in shrink-0 px-6 py-[clamp(1rem,2.5vh,1.75rem)] text-center">
      <h1 className="text-[clamp(0.875rem,1.8vw,1.5rem)] font-bold uppercase tracking-[0.2em] text-white">
        {title}
      </h1>
      <div
        className="mx-auto mt-3 h-px w-[clamp(12rem,50vw,36rem)] bg-gradient-to-r from-transparent via-white/40 to-transparent"
        aria-hidden="true"
      />
    </header>
  );
}
