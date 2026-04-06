import type { AudienceData, BuyerPersona } from "@/types";

const weights = {
  ageMatch: 0.3,
  genderMatch: 0.15,
  interestMatch: 0.35,
  countryMatch: 0.2,
};

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n));
}

/** Returns overlap ratio: share of audience age buckets that fall inside [min, max]. */
export function getAgeOverlap(
  ageMin: number,
  ageMax: number,
  ageGroups: AudienceData["ageGroups"],
): number {
  const entries = Object.entries(ageGroups);
  if (entries.length === 0) return 0;

  let weightedInside = 0;
  let total = 0;
  for (const [label, share] of entries) {
    const nums = label.match(/\d+/g)?.map(Number) ?? [];
    let bucketMin = ageMin;
    let bucketMax = ageMax;
    if (nums.length >= 2) {
      bucketMin = nums[0]!;
      bucketMax = nums[1]!;
    } else if (nums.length === 1) {
      bucketMin = nums[0]!;
      bucketMax = nums[0]!;
    }
    const mid = (bucketMin + bucketMax) / 2;
    total += share;
    if (mid >= ageMin && mid <= ageMax) weightedInside += share;
  }
  if (total === 0) return 0;
  return clamp01(weightedInside / total);
}

function normalizeGenderMap(g: Record<string, number>): Record<string, number> {
  const sum = Object.values(g).reduce((a, b) => a + b, 0);
  if (sum === 0) return {};
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(g)) {
    out[k.toLowerCase()] = v / sum;
  }
  return out;
}

/** Cosine similarity between persona target mix and audience mix (as vectors over union keys). */
export function getGenderSimilarity(
  personaGenders: string[],
  audienceGenders: AudienceData["genders"],
): number {
  const aud = normalizeGenderMap(audienceGenders);
  if (Object.keys(aud).length === 0) return 0;

  const targets = new Set(personaGenders.map((g) => g.toLowerCase()));
  if (targets.size === 0) return 0;

  let dot = 0;
  let pa = 0;
  let pb = 0;
  const keys = new Set<string>(Object.keys(aud));
  targets.forEach((k) => keys.add(k));
  for (const k of Array.from(keys)) {
    const a = targets.has(k) ? 1 / targets.size : 0;
    const b = aud[k] ?? 0;
    dot += a * b;
    pa += a * a;
    pb += b * b;
  }
  if (pa === 0 || pb === 0) return 0;
  return clamp01(dot / Math.sqrt(pa * pb));
}

export function getInterestOverlap(
  personaInterests: string[],
  audienceInterests: string[],
): number {
  const a = new Set(personaInterests.map((s) => s.toLowerCase().trim()).filter(Boolean));
  const b = new Set(audienceInterests.map((s) => s.toLowerCase().trim()).filter(Boolean));
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const x of Array.from(a)) if (b.has(x)) inter += 1;
  return inter / (a.size + b.size - inter);
}

export function getCountryOverlap(
  personaCountries: string[],
  topCountries: AudienceData["topCountries"],
): number {
  const targets = new Set(personaCountries.map((c) => c.toUpperCase()));
  if (targets.size === 0) return 0;
  const entries = Object.entries(topCountries);
  if (entries.length === 0) return 0;
  let weightMatch = 0;
  let total = 0;
  for (const [code, share] of entries) {
    total += share;
    if (targets.has(code.toUpperCase())) weightMatch += share;
  }
  if (total === 0) return 0;
  return clamp01(weightMatch / total);
}

/**
 * Audience–buyer match score (0–100). Uses weighted blend of age, gender,
 * interest, and country alignment.
 */
export function calculateMatchScore(
  persona: BuyerPersona,
  audience: AudienceData,
): number {
  const ageScore = getAgeOverlap(persona.ageMin, persona.ageMax, audience.ageGroups);
  const genderScore = getGenderSimilarity(persona.genders, audience.genders);
  const interestScore = getInterestOverlap(persona.interests, audience.interests);
  const countryScore = getCountryOverlap(persona.countries, audience.topCountries);

  const raw =
    ageScore * weights.ageMatch +
    genderScore * weights.genderMatch +
    interestScore * weights.interestMatch +
    countryScore * weights.countryMatch;

  return Math.round(clamp01(raw) * 100);
}
