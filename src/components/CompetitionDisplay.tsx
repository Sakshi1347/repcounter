import { useCallback, useEffect, useRef, useState } from "react";
import type { CompetitionDisplayData } from "../data/competitionSession";
import type { CompletionStatus } from "../data/competitionResults";
import { AthleteInfo } from "./AthleteInfo";
import { CompetitionHeader } from "./CompetitionHeader";
import { CompetitionStats } from "./CompetitionStats";

interface CompetitionDisplayProps {
  data: CompetitionDisplayData;
  onComplete: (finalReps: number, status: CompletionStatus) => void;
}

function parseTimeToSeconds(time: string): number {
  const [minutes, seconds] = time.split(":").map(Number);
  return minutes * 60 + seconds;
}

function formatSeconds(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function CompetitionDisplay({ data, onComplete }: CompetitionDisplayProps) {
  const {
    competitionTitle,
    athleteName,
    countryName,
    countryFlagImage,
    athleteImageUrl,
    platform,
    remainingTime,
  } = data;

  const [reps, setReps] = useState(0);
  const [secondsRemaining, setSecondsRemaining] = useState(() =>
    parseTimeToSeconds(remainingTime),
  );
  const [hasEnded, setHasEnded] = useState(false);
  const repsRef = useRef(reps);

  useEffect(() => {
    repsRef.current = reps;
  }, [reps]);

  const finishCompetition = useCallback(
    (status: CompletionStatus) => {
      if (hasEnded) return;
      setHasEnded(true);
      onComplete(repsRef.current, status);
    },
    [hasEnded, onComplete],
  );

  const incrementReps = useCallback(() => {
    if (hasEnded || secondsRemaining <= 0) return;
    setReps((prev) => prev + 1);
  }, [hasEnded, secondsRemaining]);

  useEffect(() => {
    setSecondsRemaining(parseTimeToSeconds(remainingTime));
  }, [remainingTime]);

  useEffect(() => {
    if (hasEnded) return;

    const intervalId = window.setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(intervalId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [hasEnded]);

  useEffect(() => {
    if (secondsRemaining === 0 && !hasEnded) {
      finishCompetition("completed");
    }
  }, [secondsRemaining, hasEnded, finishCompetition]);

  useEffect(() => {
    if (hasEnded) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code !== "Space") return;
      event.preventDefault();
      if (event.repeat) return;
      incrementReps();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hasEnded, incrementReps]);

  const formattedTime = formatSeconds(secondsRemaining);

  return (
    <div
      className="relative flex h-screen w-screen flex-col overflow-hidden bg-black"
      onClick={incrementReps}
      role="presentation"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.04)_0%,transparent_60%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-[50vh] w-[60vw] bg-[radial-gradient(ellipse_at_bottom_right,rgba(57,255,20,0.05)_0%,transparent_70%)]"
        aria-hidden="true"
      />

      <CompetitionHeader title={competitionTitle} />

      <main className="relative z-10 flex min-h-0 flex-1">
        <section
          className="flex w-[40%] items-center justify-center border-r border-white/10 px-[clamp(1rem,3vw,2.5rem)]"
          aria-label="Athlete information panel"
        >
          <AthleteInfo
            name={athleteName}
            countryName={countryName}
            countryFlagImage={countryFlagImage}
            imageUrl={athleteImageUrl}
            platform={platform}
          />
        </section>

        <section
          className="flex w-[60%] items-center justify-center px-[clamp(1rem,3vw,2.5rem)]"
          aria-label="Competition statistics panel"
        >
          <CompetitionStats formattedTime={formattedTime} repCount={reps} />
        </section>
      </main>

      {!hasEnded && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            finishCompetition("ended_by_judge");
          }}
          className="absolute bottom-6 right-6 z-20 rounded-xl border border-white/15 bg-white/[0.06] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white/70 backdrop-blur-sm transition-all hover:border-amber-400/40 hover:bg-white/10 hover:text-white"
        >
          End Competition
        </button>
      )}
    </div>
  );
}
