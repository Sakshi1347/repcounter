import { COMPETITION_TITLE } from "../../data/competitionSession";
import type { CompetitionResult } from "../../data/competitionResults";
import { AthleteResultCard } from "./AthleteResultCard";
import { FinalScoreSection } from "./FinalScoreSection";

interface CompetitionResultsScreenProps {
  result: CompetitionResult;
  onNextAthlete: () => void;
  onViewLeaderboard: () => void;
}

export function CompetitionResultsScreen({
  result,
  onNextAthlete,
  onViewLeaderboard,
}: CompetitionResultsScreenProps) {
  return (
    <div className="relative flex h-screen w-screen flex-col overflow-hidden bg-black">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.04)_0%,transparent_60%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-[50vh] w-[60vw] bg-[radial-gradient(ellipse_at_bottom_right,rgba(57,255,20,0.06)_0%,transparent_70%)]"
        aria-hidden="true"
      />

      <header className="animate-fade-in shrink-0 px-6 py-[clamp(1rem,2.5vh,1.75rem)] text-center">
        <h1 className="text-[clamp(0.875rem,1.8vw,1.5rem)] font-bold uppercase tracking-[0.2em] text-white">
          {COMPETITION_TITLE}
        </h1>
        <p className="mt-3 text-[clamp(1rem,2vw,1.375rem)] font-bold uppercase tracking-[0.3em] text-white">
          Official Results
        </p>
        <div
          className="mx-auto mt-3 h-px w-[clamp(12rem,50vw,36rem)] bg-gradient-to-r from-transparent via-white/40 to-transparent"
          aria-hidden="true"
        />
      </header>

      <main className="relative z-10 flex min-h-0 flex-1">
        <section
          className="flex w-[40%] items-center justify-center border-r border-white/10 px-[clamp(1rem,3vw,2.5rem)]"
          aria-label="Athlete result details"
        >
          <AthleteResultCard result={result} />
        </section>

        <section
          className="flex w-[60%] items-center justify-center px-[clamp(1rem,3vw,2.5rem)]"
          aria-label="Final score"
        >
          <FinalScoreSection
            finalReps={result.finalReps}
            competitionDuration={result.competitionDuration}
            completionStatus={result.completionStatus}
          />
        </section>
      </main>

      <footer className="relative z-10 shrink-0 border-t border-white/10 px-6 py-5">
        <div className="mx-auto flex max-w-2xl gap-4">
          <button
            type="button"
            onClick={onNextAthlete}
            className="flex-1 rounded-2xl border border-amber-400/40 bg-gradient-to-b from-amber-500 to-amber-600 px-6 py-4 text-sm font-bold uppercase tracking-[0.2em] text-black shadow-[0_0_30px_rgba(245,158,11,0.2)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_50px_rgba(245,158,11,0.4)] sm:text-base"
          >
            Next Athlete
          </button>
          <button
            type="button"
            onClick={onViewLeaderboard}
            className="flex-1 rounded-2xl border border-white/15 bg-white/[0.05] px-6 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-white/30 hover:bg-white/[0.1] sm:text-base"
          >
            View Leaderboard
          </button>
        </div>
      </footer>
    </div>
  );
}
