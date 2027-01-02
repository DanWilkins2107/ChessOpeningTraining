export const countedUnlessZero = (amount: number, noun: string) =>
  amount === 0 ? [] : [`${amount} ${noun}${amount === 1 ? '' : 's'}`];
