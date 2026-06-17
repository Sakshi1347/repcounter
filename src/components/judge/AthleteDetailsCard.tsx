import type { Athlete } from "../../data/athletes";
import { CountryInfo } from "../CountryInfo";

interface AthleteDetailsCardProps {
  athlete: Athlete;
}

interface DetailItemProps {
  label: string;
  value: string;
}

function DetailItem({ label, value }: DetailItemProps) {
  return (
    <div className="rounded-lg bg-white/[0.04] px-4 py-3">
      <dt className="text-xs font-semibold uppercase tracking-wider text-white/45">
        {label}
      </dt>
      <dd className="mt-1 text-base font-semibold text-white">{value}</dd>
    </div>
  );
}

export function AthleteDetailsCard({ athlete }: AthleteDetailsCardProps) {
  return (
    <article className="animate-fade-in rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-xl backdrop-blur-sm">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <img
          src={athlete.image}
          alt={`${athlete.name} profile`}
          className="h-28 w-28 shrink-0 rounded-full border-2 border-white/20 object-cover shadow-lg"
        />

        <div className="flex-1 text-center sm:text-left">
          <h3 className="text-2xl font-bold text-white">{athlete.name}</h3>
          <div className="mt-2 flex justify-center sm:justify-start">
            <CountryInfo
              flagImage={athlete.flagImage}
              countryName={athlete.country}
              layout="inline"
              flagSize="md"
              textClassName="text-lg font-medium text-white/80"
            />
          </div>
        </div>
      </div>

      <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <DetailItem label="Gender" value={athlete.gender} />
        <DetailItem label="Bodyweight Category" value={athlete.bodyweightCategory} />
        <DetailItem label="Competition Kettlebell" value={athlete.kbWeight} />
        <DetailItem label="Athlete ID" value={athlete.id} />
      </dl>
    </article>
  );
}
