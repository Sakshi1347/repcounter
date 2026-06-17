import type { CompetitionResult } from "../../data/competitionResults";
import { CountryInfo } from "../CountryInfo";

interface AthleteResultCardProps {
  result: CompetitionResult;
}

interface DetailRowProps {
  label: string;
  value: string;
}

function DetailRow({ label, value }: DetailRowProps) {
  return (
    <p className="text-[clamp(0.875rem,1.4vw,1.125rem)] text-white/80">
      <span className="font-semibold text-white/50">{label}: </span>
      {value}
    </p>
  );
}

export function AthleteResultCard({ result }: AthleteResultCardProps) {
  const { athlete, event, platform } = result;

  return (
    <section
      className="animate-fade-in-delay-1 flex flex-col items-center text-center"
      aria-label="Athlete result information"
    >
      <div className="relative mb-6">
        <div
          className="absolute inset-0 rounded-full bg-white/10 blur-xl"
          aria-hidden="true"
        />
        <img
          src={athlete.image}
          alt={`${athlete.name} profile`}
          className="relative h-[clamp(9rem,16vh,12rem)] w-[clamp(9rem,16vh,12rem)] rounded-full border-[3px] border-white object-cover shadow-[0_0_40px_rgba(255,255,255,0.08)]"
        />
      </div>

      <h2 className="max-w-full px-4 text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-tight text-white">
        {athlete.name}
      </h2>

      <CountryInfo
        flagImage={athlete.flagImage}
        countryName={athlete.country}
        layout="stacked"
        flagSize="lg"
        textClassName="text-[clamp(1rem,1.8vw,1.375rem)] font-medium text-white"
      />

      <div className="mt-6 space-y-2">
        <DetailRow label="Event" value={event} />
        <DetailRow label="Platform" value={platform.replace("Platform ", "")} />
        <DetailRow label="Bodyweight Category" value={athlete.bodyweightCategory} />
        <DetailRow label="Kettlebell Weight" value={athlete.kbWeight} />
        <DetailRow label="Gender" value={athlete.gender} />
      </div>
    </section>
  );
}
