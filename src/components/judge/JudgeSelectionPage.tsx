import { useMemo, useState } from "react";
import type { Athlete } from "../../data/athletes";
import {
  DEFAULT_ATHLETE_FILTERS,
  filterAthletes,
  type AthleteFilters,
} from "../../data/athletes";
import { COMPETITION_TITLE, type CompetitionSession } from "../../data/competitionSession";
import type { CompetitionEvent } from "../../data/events";
import { AthleteCard } from "./AthleteCard";
import { EventSelect } from "./EventSelect";
import { FilterPanel } from "./FilterPanel";
import { SelectedAthleteSummary } from "./SelectedAthleteSummary";

interface JudgeSelectionPageProps {
  onStartCompetition: (session: CompetitionSession) => void;
}

export function JudgeSelectionPage({ onStartCompetition }: JudgeSelectionPageProps) {
  const [filters, setFilters] = useState<AthleteFilters>(DEFAULT_ATHLETE_FILTERS);
  const [selectedAthlete, setSelectedAthlete] = useState<Athlete | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<CompetitionEvent | "">("");

  const filteredAthletes = useMemo(() => filterAthletes(filters), [filters]);

  const canStart = selectedAthlete !== null && selectedEvent !== "";

  const handleStart = () => {
    if (!selectedAthlete || !selectedEvent) return;

    onStartCompetition({
      athlete: selectedAthlete,
      event: selectedEvent,
    });
  };

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-black">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.04)_0%,transparent_55%)]"
        aria-hidden="true"
      />

      <header className="relative z-10 shrink-0 border-b border-white/10 px-6 py-5 text-center sm:px-8">
        <h1 className="text-lg font-bold uppercase tracking-[0.15em] text-white sm:text-xl lg:text-2xl">
          {COMPETITION_TITLE}
        </h1>
        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-400/80 sm:text-sm">
          Judge Athlete Selection Panel
        </p>
      </header>

      <div className="relative z-10 flex min-h-0 flex-1">
        <div className="w-72 shrink-0 lg:w-80">
          <FilterPanel
            filters={filters}
            onChange={setFilters}
            resultCount={filteredAthletes.length}
          />
        </div>

        <main className="flex min-w-0 flex-1 flex-col">
          <div className="shrink-0 space-y-5 border-b border-white/10 px-6 py-5 sm:px-8">
            {selectedAthlete && <SelectedAthleteSummary athlete={selectedAthlete} />}

            <EventSelect value={selectedEvent} onChange={setSelectedEvent} />

            <button
              type="button"
              onClick={handleStart}
              disabled={!canStart}
              className="w-full rounded-2xl border border-amber-400/40 bg-gradient-to-b from-amber-500 to-amber-600 px-8 py-4 text-base font-bold uppercase tracking-[0.25em] text-black shadow-[0_0_30px_rgba(245,158,11,0.2)] transition-all duration-300 enabled:cursor-pointer enabled:hover:scale-[1.01] enabled:hover:shadow-[0_0_50px_rgba(245,158,11,0.4)] disabled:cursor-not-allowed disabled:border-white/10 disabled:from-zinc-700 disabled:to-zinc-800 disabled:text-white/30 disabled:shadow-none sm:text-lg"
            >
              Start Competition
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5 sm:px-8">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-white/70">
                Registered Athletes
              </h2>
              <span className="text-xs text-white/40">
                {filteredAthletes.length} of {filterAthletes(DEFAULT_ATHLETE_FILTERS).length}
              </span>
            </div>

            {filteredAthletes.length > 0 ? (
              <div className="grid gap-3 pb-6 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-2">
                {filteredAthletes.map((athlete) => (
                  <AthleteCard
                    key={athlete.id}
                    athlete={athlete}
                    isSelected={selectedAthlete?.id === athlete.id}
                    onSelect={setSelectedAthlete}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-16 text-center">
                <p className="text-base font-medium text-white/50">No athletes match your filters</p>
                <p className="mt-2 text-sm text-white/30">
                  Try adjusting your search or filter criteria
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
