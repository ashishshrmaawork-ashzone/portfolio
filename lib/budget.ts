export function calculateBudget(costs: number[]) {
  if (costs.length !== 5 || costs.some(cost => !Number.isFinite(cost) || cost < 0 || cost > 1_000_000_000)) {
    return null;
  }
  const [build, extras, annual, hosting, upkeep] = costs.map(cost => Math.round(cost * 100));
  return {
    launch: (build + extras) / 100,
    recurring: (annual + 12 * (hosting + upkeep)) / 100,
  };
}
