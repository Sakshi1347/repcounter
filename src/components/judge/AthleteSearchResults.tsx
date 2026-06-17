import type { Athlete } from "../../data/athletes";
import { CountryFlag } from "../CountryFlag";

interface AthleteSearchResultsProps {
  results: Athlete[];
  onSelect: (athlete: Athlete) => void;
}

export function AthleteSearchResults({
  results,
  onSelect,
}: AthleteSearchResultsProps) {
  if (results.length === 0) return null;

  return (
    <ul
      className="absolute z-20 mt-2 max-h-64 w-full overflow-y-auto rounded-xl border border-white/10 bg-zinc-900/95 shadow-2xl backdrop-blur-sm"
      role="listbox"
      aria-label="Athlete suggestions"
    >
      <li className="border-b border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white/50">
        Suggestions
      </li>
      {results.map((athlete) => (
        <li key={athlete.id} role="option">
          <button
            type="button"
            onClick={() => onSelect(athlete)}
            className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-white/10"
          >
            <img
              src={athlete.image}
              alt=""
              className="h-10 w-10 shrink-0 rounded-full border border-white/20 object-cover"
            />
            <span className="min-w-0 flex-1 text-base font-medium text-white">
              {athlete.name}
            </span>
            <span className="flex shrink-0 items-center gap-2 text-white/60">
              <CountryFlag
                flagImage={athlete.flagImage}
                countryName={athlete.country}
                size="sm"
              />
              <span className="text-sm">{athlete.country}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
