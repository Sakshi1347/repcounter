import type { CompetitionResult } from "../../data/competitionResults";
import { CountryFlag } from "../CountryFlag";

interface LeaderboardTableProps {
  results: CompetitionResult[];
  compact?: boolean;
}

export function LeaderboardTable({ results, compact = false }: LeaderboardTableProps) {
  if (results.length === 0) {
    return (
      <p className="text-center text-white/40">
        No completed competitions yet.
      </p>
    );
  }

  return (
    <div className="w-full">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-white/10 text-left">
            <th className="pb-3 pr-4 text-xs font-semibold uppercase tracking-wider text-white/40">
              Rank
            </th>
            <th className="pb-3 pr-4 text-xs font-semibold uppercase tracking-wider text-white/40">
              Athlete
            </th>
            <th className="pb-3 pr-4 text-xs font-semibold uppercase tracking-wider text-white/40">
              Country
            </th>
            <th className="pb-3 pr-4 text-xs font-semibold uppercase tracking-wider text-white/40">
              Event
            </th>
            <th className="pb-3 text-right text-xs font-semibold uppercase tracking-wider text-white/40">
              Reps
            </th>
          </tr>
        </thead>
        <tbody>
          {results.map((result, index) => (
            <tr
              key={`${result.athlete.id}-${result.completedAt}`}
              className="border-b border-white/5 transition-colors hover:bg-white/[0.03]"
            >
              <td className="py-3 pr-4">
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                    index === 0
                      ? "bg-amber-400/20 text-amber-400"
                      : index === 1
                        ? "bg-white/10 text-white/70"
                        : index === 2
                          ? "bg-white/[0.06] text-white/50"
                          : "text-white/40"
                  }`}
                >
                  {index + 1}
                </span>
              </td>
              <td
                className={`py-3 pr-4 font-semibold text-white ${
                  compact
                    ? "text-sm"
                    : "text-[clamp(0.875rem,1.4vw,1.125rem)]"
                }`}
              >
                {result.athlete.name}
              </td>
              <td className="py-3 pr-4">
                <div className="flex items-center gap-2">
                  <CountryFlag
                    flagImage={result.athlete.flagImage}
                    countryName={result.athlete.country}
                    size="sm"
                  />
                  <span
                    className={`text-white/70 ${
                      compact ? "text-sm" : "text-[clamp(0.8rem,1.2vw,1rem)]"
                    }`}
                  >
                    {result.athlete.country}
                  </span>
                </div>
              </td>
              <td
                className={`py-3 pr-4 text-white/60 ${
                  compact ? "text-sm" : "text-[clamp(0.8rem,1.2vw,1rem)]"
                }`}
              >
                {result.event}
              </td>
              <td className="py-3 text-right">
                <span
                  className={`font-bold tabular-nums text-neon-green ${
                    compact
                      ? "text-base"
                      : "text-[clamp(1rem,1.6vw,1.25rem)]"
                  }`}
                >
                  {result.finalReps}
                </span>
                <span className="ml-1 text-xs text-white/40">Reps</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
