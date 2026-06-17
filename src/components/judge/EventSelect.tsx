import { competitionEvents, type CompetitionEvent } from "../../data/events";

interface EventSelectProps {
  value: CompetitionEvent | "";
  onChange: (event: CompetitionEvent) => void;
}

export function EventSelect({ value, onChange }: EventSelectProps) {
  return (
    <div className="w-full">
      <label
        htmlFor="event-select"
        className="mb-3 block text-sm font-semibold uppercase tracking-wider text-white/70"
      >
        Select Event
      </label>
      <select
        id="event-select"
        value={value}
        onChange={(e) => onChange(e.target.value as CompetitionEvent)}
        className="w-full cursor-pointer appearance-none rounded-xl border border-white/15 bg-white/5 bg-[length:1.25rem] bg-[right_1rem_center] bg-no-repeat px-5 py-4 text-lg text-white outline-none transition-colors focus:border-amber-400/50 focus:ring-2 focus:ring-amber-400/20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='rgba(255,255,255,0.5)'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
        }}
      >
        <option value="" disabled className="bg-zinc-900 text-white/50">
          Choose an event...
        </option>
        {competitionEvents.map((event) => (
          <option key={event} value={event} className="bg-zinc-900 text-white">
            {event}
          </option>
        ))}
      </select>
    </div>
  );
}
