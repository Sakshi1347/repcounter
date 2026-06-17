import type { Athlete } from "./athletes";
import type { CompetitionEvent } from "./events";

export type CompletionStatus = "completed" | "ended_by_judge";

export interface CompetitionResult {
  athlete: Athlete;
  event: CompetitionEvent;
  platform: string;
  finalReps: number;
  competitionDuration: string;
  completedAt: string;
  completionStatus: CompletionStatus;
}

export function sortLeaderboard(results: CompetitionResult[]): CompetitionResult[] {
  return [...results].sort((a, b) => b.finalReps - a.finalReps);
}

export function buildCompetitionResult(
  athlete: Athlete,
  event: CompetitionEvent,
  platform: string,
  finalReps: number,
  competitionDuration: string,
  completionStatus: CompletionStatus,
): CompetitionResult {
  return {
    athlete,
    event,
    platform,
    finalReps,
    competitionDuration,
    completedAt: new Date().toISOString(),
    completionStatus,
  };
}
