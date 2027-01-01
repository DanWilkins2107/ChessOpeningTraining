// fallow-ignore-file unused-file -- c9404aac 2027-01-29 landed ahead of daily test completion (c9404aac), its first consumer.

// Adding decimal weights can leave a perfect test at 99.99999999999999.
export const floorPercent = (percent: number) =>
  Math.floor(Number(percent.toFixed(6)));
