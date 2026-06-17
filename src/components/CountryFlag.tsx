interface CountryFlagProps {
  flagImage: string;
  countryName: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  sm: "w-8",
  md: "w-12",
  lg: "w-[clamp(3.75rem,5vw,5rem)]",
} as const;

export function CountryFlag({
  flagImage,
  countryName,
  size = "md",
  className = "",
}: CountryFlagProps) {
  return (
    <img
      src={flagImage}
      alt={`${countryName} flag`}
      className={`h-auto rounded-sm border border-white/20 object-contain shadow-[0_2px_8px_rgba(0,0,0,0.4)] ${sizeClasses[size]} ${className}`}
    />
  );
}
