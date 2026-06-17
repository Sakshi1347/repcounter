import type { AthleteFilters } from "../../data/athletes";
import {
  bodyweightFilterOptions,
  countryFilterOptions,
  genderFilterOptions,
  kbWeightFilterOptions,
} from "../../data/athletes";

interface FilterPanelProps {
  filters: AthleteFilters;
  onChange: (filters: AthleteFilters) => void;
  resultCount: number;
}

interface FilterSelectProps {
  id: string;
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

const selectClassName =
  "w-full cursor-pointer appearance-none rounded-xl border border-white/15 bg-white/5 bg-[length:1.25rem] bg-[right_1rem_center] bg-no-repeat px-4 py-3 text-sm text-white outline-none transition-colors focus:border-amber-400/50 focus:ring-2 focus:ring-amber-400/20";

const chevronStyle = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='rgba(255,255,255,0.5)'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
};

function FilterSelect({ id, label, value, options, onChange }: FilterSelectProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/60"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={selectClassName}
        style={chevronStyle}
      >
        {options.map((option) => (
          <option key={option} value={option} className="bg-zinc-900 text-white">
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export function FilterPanel({ filters, onChange, resultCount }: FilterPanelProps) {
  const update = (partial: Partial<AthleteFilters>) => {
    onChange({ ...filters, ...partial });
  };

  const hasActiveFilters =
    filters.search.trim() !== "" ||
    filters.country !== "All Countries" ||
    filters.gender !== "All" ||
    filters.bodyweightCategory !== "All" ||
    filters.kbWeight !== "All";

  const handleClear = () => {
    onChange({
      search: "",
      country: "All Countries",
      gender: "All",
      bodyweightCategory: "All",
      kbWeight: "All",
    });
  };

  return (
    <aside className="flex h-full flex-col border-r border-white/10 bg-white/[0.02]">
      <div className="border-b border-white/10 px-5 py-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-white/80">
          Filters &amp; Search
        </h2>
        <p className="mt-1 text-xs text-white/40">
          {resultCount} athlete{resultCount !== 1 ? "s" : ""} found
        </p>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
        <div>
          <label
            htmlFor="athlete-search"
            className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/60"
          >
            Search
          </label>
          <input
            id="athlete-search"
            type="search"
            value={filters.search}
            onChange={(e) => update({ search: e.target.value })}
            placeholder="Search by athlete name or country..."
            autoComplete="off"
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition-colors focus:border-amber-400/50 focus:bg-white/[0.07] focus:ring-2 focus:ring-amber-400/20"
          />
        </div>

        <FilterSelect
          id="country-filter"
          label="Country"
          value={filters.country}
          options={countryFilterOptions}
          onChange={(country) => update({ country })}
        />

        <FilterSelect
          id="gender-filter"
          label="Gender"
          value={filters.gender}
          options={genderFilterOptions}
          onChange={(gender) => update({ gender })}
        />

        <FilterSelect
          id="bodyweight-filter"
          label="Bodyweight Category"
          value={filters.bodyweightCategory}
          options={bodyweightFilterOptions}
          onChange={(bodyweightCategory) => update({ bodyweightCategory })}
        />

        <FilterSelect
          id="kb-weight-filter"
          label="Kettlebell Weight"
          value={filters.kbWeight}
          options={kbWeightFilterOptions}
          onChange={(kbWeight) => update({ kbWeight })}
        />

        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleClear}
            className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white/60 transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
          >
            Clear All Filters
          </button>
        )}
      </div>
    </aside>
  );
}
