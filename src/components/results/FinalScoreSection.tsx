import type { CompletionStatus } from "../../data/competitionResults";
import { RepCounter } from "../RepCounter";

interface FinalScoreSectionProps {
  finalReps: number;
  competitionDuration: string;
  completionStatus: CompletionStatus;
}

const statusLabels: Record<CompletionStatus, string> = {
  completed: "COMPLETED",
  ended_by_judge: "ENDED BY JUDGE",
};

export function FinalScoreSection({
  finalReps,
  competitionDuration,
  completionStatus,
}: FinalScoreSectionProps) {
  return (
    <section
      className="animate-fade-in-delay-2 flex flex-col items-center justify-center text-center"
      aria-label="Final competition score"
    >
      <RepCounter count={finalReps} label="FINAL REPS" />

      <p className="mt-[clamp(1.5rem,4vh,2.5rem)] text-[clamp(1.125rem,2vw,1.5rem)] font-medium text-white">
        Competition Time:{" "}
        <span className="font-bold tabular-nums">{competitionDuration}</span>
      </p>

      <div className="mt-6 rounded-xl border border-white/15 bg-white/[0.05] px-8 py-4 backdrop-blur-sm">
        <p className="text-[clamp(0.75rem,1.2vw,0.875rem)] font-semibold uppercase tracking-[0.25em] text-white/50">
          Status
        </p>
        <p
          className={`mt-1 text-[clamp(1rem,1.8vw,1.375rem)] font-bold uppercase tracking-wider ${
            completionStatus === "completed" ? "text-neon-green" : "text-amber-400"
          }`}
        >
          {statusLabels[completionStatus]}
        </p>
      </div>
    </section>
  );
}
