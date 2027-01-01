// Measured in squares, from the faintest arrow to the strongest.
export const styleOf = (strength: number) => ({
  opacity: 0.3 + 0.65 * strength,
  shaft: 0.04 + 0.095 * strength,
  head: 0.39 + 0.28 * strength,
  wing: 0.18 + 0.17 * strength,
});
