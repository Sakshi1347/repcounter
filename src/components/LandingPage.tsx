import { StartButton } from "./StartButton";

interface LandingPageProps {
  onStart: () => void;
}

const TITLE_LINES = [
  "WORLD CHAMPIONSHIP,",
  "KETTLEBELL SPORT,",
  "2026",
] as const;

export function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-black">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,transparent_65%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(245,158,11,0.06)_0%,transparent_50%)]"
        aria-hidden="true"
      />

      <main className="relative z-10 flex flex-col items-center px-[clamp(1.5rem,5vw,4rem)] text-center">
        <header className="animate-fade-in">
          <h1 className="flex flex-col gap-[clamp(0.25rem,1vh,0.75rem)]">
            {TITLE_LINES.map((line) => (
              <span
                key={line}
                className="text-[clamp(1.75rem,5vw,4rem)] font-bold uppercase leading-tight tracking-[0.18em] text-white"
              >
                {line}
              </span>
            ))}
          </h1>

          <div
            className="mx-auto mt-[clamp(1.5rem,4vh,2.5rem)] h-px w-[clamp(10rem,50vw,32rem)] bg-gradient-to-r from-transparent via-amber-400/50 to-transparent"
            aria-hidden="true"
          />
        </header>

        <div className="mt-[clamp(3rem,8vh,5rem)]">
          <StartButton onClick={onStart} />
        </div>
      </main>
    </div>
  );
}
