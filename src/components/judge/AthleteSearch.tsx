import { useEffect, useRef, useState } from "react";
import type { Athlete } from "../../data/athletes";
import { filterAthletesByName } from "../../data/athletes";
import { AthleteSearchResults } from "./AthleteSearchResults";

interface AthleteSearchProps {
  selectedAthlete: Athlete | null;
  onSelect: (athlete: Athlete) => void;
}

export function AthleteSearch({ selectedAthlete, onSelect }: AthleteSearchProps) {
  const [query, setQuery] = useState(selectedAthlete?.name ?? "");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const results = filterAthletesByName(query);

  useEffect(() => {
    if (selectedAthlete) {
      setQuery(selectedAthlete.name);
    }
  }, [selectedAthlete]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (value: string) => {
    setQuery(value);
    setIsOpen(true);
  };

  const handleSelect = (athlete: Athlete) => {
    onSelect(athlete);
    setQuery(athlete.name);
    setIsOpen(false);
  };

  const showResults = isOpen && query.trim().length > 0 && results.length > 0;

  return (
    <div ref={containerRef} className="relative w-full">
      <label htmlFor="athlete-search" className="sr-only">
        Search athlete by name
      </label>
      <input
        id="athlete-search"
        type="search"
        value={query}
        onChange={(e) => handleChange(e.target.value)}
        onFocus={() => setIsOpen(true)}
        placeholder="Search athlete by name..."
        autoComplete="off"
        className="w-full rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-lg text-white placeholder:text-white/40 outline-none transition-colors focus:border-amber-400/50 focus:bg-white/[0.07] focus:ring-2 focus:ring-amber-400/20"
      />
      {showResults && (
        <AthleteSearchResults results={results} onSelect={handleSelect} />
      )}
      {isOpen && query.trim().length > 0 && results.length === 0 && (
        <p className="absolute z-20 mt-2 w-full rounded-xl border border-white/10 bg-zinc-900/95 px-4 py-3 text-sm text-white/50">
          No athletes found matching &ldquo;{query}&rdquo;
        </p>
      )}
    </div>
  );
}
