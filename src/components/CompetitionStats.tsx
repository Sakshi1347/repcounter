import { RepCounter } from "./RepCounter";
import { TimerDisplay } from "./TimerDisplay";

interface CompetitionStatsProps {
  formattedTime: string;
  repCount: number;
}

export function CompetitionStats({ formattedTime, repCount }: CompetitionStatsProps) {
  return (
    <section
      className="animate-fade-in-delay-2 flex flex-col items-center justify-center gap-[clamp(1.5rem,5vh,3rem)]"
      aria-label="Competition statistics"
    >
      <TimerDisplay time={formattedTime} />
      <RepCounter count={repCount} />
    </section>
  );
}
