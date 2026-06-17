import type { Athlete } from "../../data/athletes";
import { CountryInfo } from "../CountryInfo";

interface AthleteCardProps {
  athlete: Athlete;
  isSelected: boolean;
  onSelect: (athlete: Athlete) => void;
}

export function AthleteCard({ athlete, isSelected, onSelect }: AthleteCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(athlete)}
      aria-pressed={isSelected}
      className={`group w-full rounded-xl border p-4 text-left transition-all duration-200 ${
        isSelected
          ? "border-amber-400/60 bg-amber-400/[0.08] shadow-[0_0_24px_rgba(245,158,11,0.15)]"
          : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
      }`}
    >
      <div className="flex gap-4">
        <img
          src={athlete.image}
          alt={`${athlete.name} profile`}
          className={`h-16 w-16 shrink-0 rounded-full border-2 object-cover transition-colors ${
            isSelected ? "border-amber-400/50" : "border-white/15 group-hover:border-white/30"
          }`}
        />

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-bold text-white">{athlete.name}</h3>
          <div className="mt-1">
            <CountryInfo
              flagImage={athlete.flagImage}
              countryName={athlete.country}
              layout="inline"
              flagSize="sm"
              textClassName="text-sm text-white/70"
            />
          </div>

          <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
            <div>
              <dt className="text-white/40">Gender</dt>
              <dd className="font-medium text-white/80">{athlete.gender}</dd>
            </div>
            <div>
              <dt className="text-white/40">Bodyweight</dt>
              <dd className="font-medium text-white/80">{athlete.bodyweightCategory}</dd>
            </div>
            <div>
              <dt className="text-white/40">KB Weight</dt>
              <dd className="font-medium text-white/80">{athlete.kbWeight}</dd>
            </div>
            <div>
              <dt className="text-white/40">ID</dt>
              <dd className="font-medium text-white/80">{athlete.id}</dd>
            </div>
          </dl>
        </div>
      </div>
    </button>
  );
}
