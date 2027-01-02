import { pad } from './elements/pad/pad';

export const localDay = (date: Date) =>
  // Training is counted by the user's own day, not the UTC day.
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
