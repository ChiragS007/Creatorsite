export type BuyerPersona = {
  ageMin: number;
  ageMax: number;
  genders: string[];
  interests: string[];
  countries: string[];
  incomeLevel?: string;
  jobTypes?: string[];
};

export type AgeGroups = Record<string, number>;

export type GenderSplit = Record<string, number>;

export type TopCountries = Record<string, number>;

export type AudienceData = {
  ageGroups: AgeGroups;
  genders: GenderSplit;
  topCountries: TopCountries;
  interests: string[];
};

export type RatingInput = {
  deliveryRate: number;
  onTime: boolean;
  ftcCompliant: boolean;
  postRetained: boolean;
  stars: number;
};
