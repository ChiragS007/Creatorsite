import type { RatingInput } from "@/types";

const weights = {
  deliveryRate: 0.3,
  onTime: 0.25,
  ftcCompliant: 0.2,
  postRetained: 0.15,
  starRating: 0.1,
};

function avg(nums: number[]): number {
  if (nums.length === 0) return 0;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

/** Reliability score on a 0–10 scale from completed campaign ratings. */
export function calculateReliabilityScore(ratings: RatingInput[]): number {
  if (ratings.length === 0) return 0;

  const deliveryScore = avg(ratings.map((r) => r.deliveryRate));
  const onTimeScore = avg(ratings.map((r) => (r.onTime ? 1 : 0)));
  const ftcScore = avg(ratings.map((r) => (r.ftcCompliant ? 1 : 0)));
  const retentionScore = avg(ratings.map((r) => (r.postRetained ? 1 : 0)));
  const starScore = avg(ratings.map((r) => (r.stars - 1) / 4));

  const raw =
    deliveryScore * weights.deliveryRate +
    onTimeScore * weights.onTime +
    ftcScore * weights.ftcCompliant +
    retentionScore * weights.postRetained +
    starScore * weights.starRating;

  return Math.round(raw * 100) / 10;
}
