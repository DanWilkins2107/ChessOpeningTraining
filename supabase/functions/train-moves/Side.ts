export const Side = {
  White: 'white',
  Black: 'black',
} as const;

export type Side = (typeof Side)[keyof typeof Side];
