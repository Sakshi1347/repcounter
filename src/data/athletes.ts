export interface Athlete {
  id: string;
  name: string;
  country: string;
  flagImage: string;
  gender: string;
  bodyweightCategory: string;
  kbWeight: string;
  image: string;
}

export interface AthleteFilters {
  search: string;
  country: string;
  gender: string;
  bodyweightCategory: string;
  kbWeight: string;
}

export const DEFAULT_ATHLETE_FILTERS: AthleteFilters = {
  search: "",
  country: "All Countries",
  gender: "All",
  bodyweightCategory: "All",
  kbWeight: "All",
};

export const athletes: Athlete[] = [
  {
    id: "ATH001",
    name: "Zoha Nasar Sharif",
    country: "India",
    flagImage: "https://flagcdn.com/w80/in.png",
    gender: "Female",
    bodyweightCategory: "58 kg",
    kbWeight: "16 kg",
    image: "https://ui-avatars.com/api/?name=Zoha+Nasar+Sharif&background=1a1a2e&color=fff&size=200",
  },
  {
    id: "ATH002",
    name: "Govind Kumar Jha",
    country: "India",
    flagImage: "https://flagcdn.com/w80/in.png",
    gender: "Male",
    bodyweightCategory: "85 kg",
    kbWeight: "32 kg",
    image: "https://ui-avatars.com/api/?name=Govind+Kumar+Jha&background=1a1a2e&color=fff&size=200",
  },
  {
    id: "ATH003",
    name: "John Smith",
    country: "United States",
    flagImage: "https://flagcdn.com/w80/us.png",
    gender: "Male",
    bodyweightCategory: "73 kg",
    kbWeight: "24 kg",
    image: "https://ui-avatars.com/api/?name=John+Smith&background=1a1a2e&color=fff&size=200",
  },
  {
    id: "ATH004",
    name: "Elena Petrova",
    country: "Russia",
    flagImage: "https://flagcdn.com/w80/ru.png",
    gender: "Female",
    bodyweightCategory: "63 kg",
    kbWeight: "20 kg",
    image: "https://ui-avatars.com/api/?name=Elena+Petrova&background=1a1a2e&color=fff&size=200",
  },
  {
    id: "ATH005",
    name: "Ahmed Hassan",
    country: "Egypt",
    flagImage: "https://flagcdn.com/w80/eg.png",
    gender: "Male",
    bodyweightCategory: "85 kg",
    kbWeight: "28 kg",
    image: "https://ui-avatars.com/api/?name=Ahmed+Hassan&background=1a1a2e&color=fff&size=200",
  },
  {
    id: "ATH006",
    name: "Maria Gonzalez",
    country: "Spain",
    flagImage: "https://flagcdn.com/w80/es.png",
    gender: "Female",
    bodyweightCategory: "68 kg",
    kbWeight: "20 kg",
    image: "https://ui-avatars.com/api/?name=Maria+Gonzalez&background=1a1a2e&color=fff&size=200",
  },
  {
    id: "ATH007",
    name: "Kazuki Tanaka",
    country: "Japan",
    flagImage: "https://flagcdn.com/w80/jp.png",
    gender: "Male",
    bodyweightCategory: "78 kg",
    kbWeight: "24 kg",
    image: "https://ui-avatars.com/api/?name=Kazuki+Tanaka&background=1a1a2e&color=fff&size=200",
  },
  {
    id: "ATH008",
    name: "Aigerim Suleimenova",
    country: "Kazakhstan",
    flagImage: "https://flagcdn.com/w80/kz.png",
    gender: "Female",
    bodyweightCategory: "58 kg",
    kbWeight: "16 kg",
    image: "https://ui-avatars.com/api/?name=Aigerim+Suleimenova&background=1a1a2e&color=fff&size=200",
  },
  {
    id: "ATH009",
    name: "Lukas Weber",
    country: "Germany",
    flagImage: "https://flagcdn.com/w80/de.png",
    gender: "Male",
    bodyweightCategory: "78 kg",
    kbWeight: "32 kg",
    image: "https://ui-avatars.com/api/?name=Lukas+Weber&background=1a1a2e&color=fff&size=200",
  },
  {
    id: "ATH010",
    name: "Sophie Martin",
    country: "France",
    flagImage: "https://flagcdn.com/w80/fr.png",
    gender: "Female",
    bodyweightCategory: "63 kg",
    kbWeight: "16 kg",
    image: "https://ui-avatars.com/api/?name=Sophie+Martin&background=1a1a2e&color=fff&size=200",
  },
  {
    id: "ATH011",
    name: "Dmitri Volkov",
    country: "Russia",
    flagImage: "https://flagcdn.com/w80/ru.png",
    gender: "Male",
    bodyweightCategory: "73 kg",
    kbWeight: "28 kg",
    image: "https://ui-avatars.com/api/?name=Dmitri+Volkov&background=1a1a2e&color=fff&size=200",
  },
  {
    id: "ATH012",
    name: "Priya Sharma",
    country: "India",
    flagImage: "https://flagcdn.com/w80/in.png",
    gender: "Female",
    bodyweightCategory: "68 kg",
    kbWeight: "20 kg",
    image: "https://ui-avatars.com/api/?name=Priya+Sharma&background=1a1a2e&color=fff&size=200",
  },
  {
    id: "ATH013",
    name: "Carlos Mendez",
    country: "Spain",
    flagImage: "https://flagcdn.com/w80/es.png",
    gender: "Male",
    bodyweightCategory: "85 kg",
    kbWeight: "24 kg",
    image: "https://ui-avatars.com/api/?name=Carlos+Mendez&background=1a1a2e&color=fff&size=200",
  },
  {
    id: "ATH014",
    name: "Yuki Nakamura",
    country: "Japan",
    flagImage: "https://flagcdn.com/w80/jp.png",
    gender: "Female",
    bodyweightCategory: "58 kg",
    kbWeight: "16 kg",
    image: "https://ui-avatars.com/api/?name=Yuki+Nakamura&background=1a1a2e&color=fff&size=200",
  },
  {
    id: "ATH015",
    name: "Michael Johnson",
    country: "United States",
    flagImage: "https://flagcdn.com/w80/us.png",
    gender: "Male",
    bodyweightCategory: "78 kg",
    kbWeight: "32 kg",
    image: "https://ui-avatars.com/api/?name=Michael+Johnson&background=1a1a2e&color=fff&size=200",
  },
  {
    id: "ATH016",
    name: "Fatima El-Amir",
    country: "Egypt",
    flagImage: "https://flagcdn.com/w80/eg.png",
    gender: "Female",
    bodyweightCategory: "63 kg",
    kbWeight: "20 kg",
    image: "https://ui-avatars.com/api/?name=Fatima+El-Amir&background=1a1a2e&color=fff&size=200",
  },
  {
    id: "ATH017",
    name: "Arman Bekov",
    country: "Kazakhstan",
    flagImage: "https://flagcdn.com/w80/kz.png",
    gender: "Male",
    bodyweightCategory: "73 kg",
    kbWeight: "24 kg",
    image: "https://ui-avatars.com/api/?name=Arman+Bekov&background=1a1a2e&color=fff&size=200",
  },
  {
    id: "ATH018",
    name: "Anna Fischer",
    country: "Germany",
    flagImage: "https://flagcdn.com/w80/de.png",
    gender: "Female",
    bodyweightCategory: "73 kg",
    kbWeight: "20 kg",
    image: "https://ui-avatars.com/api/?name=Anna+Fischer&background=1a1a2e&color=fff&size=200",
  },
];

const BODYWEIGHT_ORDER = ["58 kg", "63 kg", "68 kg", "73 kg", "78 kg", "85 kg"];
const KB_WEIGHT_ORDER = ["16 kg", "20 kg", "24 kg", "28 kg", "32 kg"];

export const countryFilterOptions = [
  "All Countries",
  ...Array.from(new Set(athletes.map((a) => a.country))).sort(),
];

export const genderFilterOptions = ["All", "Male", "Female"];

export const bodyweightFilterOptions = [
  "All",
  ...BODYWEIGHT_ORDER.filter((w) =>
    athletes.some((a) => a.bodyweightCategory === w),
  ),
];

export const kbWeightFilterOptions = [
  "All",
  ...KB_WEIGHT_ORDER.filter((w) => athletes.some((a) => a.kbWeight === w)),
];

export function filterAthletes(filters: AthleteFilters): Athlete[] {
  const search = filters.search.trim().toLowerCase();

  return athletes.filter((athlete) => {
    if (search) {
      const matchesName = athlete.name.toLowerCase().includes(search);
      const matchesCountry = athlete.country.toLowerCase().includes(search);
      if (!matchesName && !matchesCountry) return false;
    }

    if (
      filters.country !== "All Countries" &&
      athlete.country !== filters.country
    ) {
      return false;
    }

    if (filters.gender !== "All" && athlete.gender !== filters.gender) {
      return false;
    }

    if (
      filters.bodyweightCategory !== "All" &&
      athlete.bodyweightCategory !== filters.bodyweightCategory
    ) {
      return false;
    }

    if (filters.kbWeight !== "All" && athlete.kbWeight !== filters.kbWeight) {
      return false;
    }

    return true;
  });
}

/** @deprecated Used by legacy AthleteSearch typeahead — prefer filterAthletes */
export function filterAthletesByName(query: string): Athlete[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  return filterAthletes({ ...DEFAULT_ATHLETE_FILTERS, search: query });
}
