type SettledPosition = Promise<string> & { value: string };

// The board reads its position with React's `use`. A promise already marked
// fulfilled is read straight away, so changing the position never suspends the
// board into its loading spinner.
export const settledPosition = (fen: string): SettledPosition =>
  Object.assign(Promise.resolve(fen), { status: 'fulfilled', value: fen });
