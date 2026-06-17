import { CountryFlag } from "./CountryFlag";

interface CountryInfoProps {
  flagImage: string;
  countryName: string;
  layout?: "stacked" | "inline";
  flagSize?: "sm" | "md" | "lg";
  textClassName?: string;
}

export function CountryInfo({
  flagImage,
  countryName,
  layout = "inline",
  flagSize = "md",
  textClassName = "text-white/80",
}: CountryInfoProps) {
  if (layout === "stacked") {
    return (
      <div className="mt-3 flex flex-col items-center gap-2">
        <CountryFlag
          flagImage={flagImage}
          countryName={countryName}
          size={flagSize}
        />
        <span className={textClassName}>{countryName}</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <CountryFlag
        flagImage={flagImage}
        countryName={countryName}
        size={flagSize}
      />
      <span className={textClassName}>{countryName}</span>
    </div>
  );
}
