import { CountryInfo } from "./CountryInfo";

interface AthleteInfoProps {
  name: string;
  countryName: string;
  countryFlagImage: string;
  imageUrl: string;
  platform: string;
}

export function AthleteInfo({
  name,
  countryName,
  countryFlagImage,
  imageUrl,
  platform,
}: AthleteInfoProps) {
  return (
    <section
      className="animate-fade-in-delay-1 flex flex-col items-center justify-center text-center"
      aria-label="Athlete information"
    >
      <div className="relative mb-6">
        <div
          className="absolute inset-0 rounded-full bg-white/10 blur-xl"
          aria-hidden="true"
        />
        <img
          src={imageUrl}
          alt={`${name} profile`}
          className="relative h-[clamp(11.25rem,18vh,13.75rem)] w-[clamp(11.25rem,18vh,13.75rem)] rounded-full border-[3px] border-white object-cover shadow-[0_0_40px_rgba(255,255,255,0.08)]"
        />
      </div>

      <h2 className="max-w-full px-4 text-[clamp(1.5rem,3vw,2.5rem)] font-bold leading-tight text-white">
        {name}
      </h2>

      <CountryInfo
        flagImage={countryFlagImage}
        countryName={countryName}
        layout="stacked"
        flagSize="lg"
        textClassName="text-[clamp(1.125rem,2vw,1.5rem)] font-medium text-white"
      />

      <p className="mt-4 text-[clamp(1rem,1.6vw,1.25rem)] font-semibold uppercase tracking-wider text-white/75">
        {platform}
      </p>
    </section>
  );
}
