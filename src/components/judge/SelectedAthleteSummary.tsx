import type { Athlete } from "../../data/athletes";
import { CountryInfo } from "../CountryInfo";

interface SelectedAthleteSummaryProps {
  athlete: Athlete;
}

export function SelectedAthleteSummary({ athlete }: SelectedAthleteSummaryProps) {
  return (
    <article className="rounded-2xl border border-amber-400/30 bg-amber-400/[0.06] p-5 shadow-[0_0_30px_rgba(245,158,11,0.1)] backdrop-blur-sm">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-amber-400/90">
        Selected Athlete
      </p>

      <div className="flex items-center gap-5">
        <img
          src={athlete.image}
          alt={`${athlete.name} profile`}
          className="h-20 w-20 shrink-0 rounded-full border-2 border-amber-400/40 object-cover shadow-lg"
        />

        <div>
          <h3 className="text-xl font-bold text-white">{athlete.name}</h3>
          <div className="mt-1.5">
            <CountryInfo
              flagImage={athlete.flagImage}
              countryName={athlete.country}
              layout="inline"
              flagSize="md"
              textClassName="text-base font-medium text-white/80"
            />
          </div>

          <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
            <div>
              <dt className="inline text-white/45">Bodyweight: </dt>
              <dd className="inline font-semibold text-white">
                {athlete.bodyweightCategory}
              </dd>
            </div>
            <div>
              <dt className="inline text-white/45">KB Weight: </dt>
              <dd className="inline font-semibold text-white">{athlete.kbWeight}</dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  );
}
