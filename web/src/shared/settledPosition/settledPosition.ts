type SettledPosition = Promise<string> & { value: string };

export const settledPosition = (fen: string): SettledPosition =>
  Object.assign(Promise.resolve(fen), { status: 'fulfilled', value: fen });
