const pad = (value: number) => String(value).padStart(2, '0');

// The date in the user's own timezone, as YYYY-MM-DD: training is counted by
// the day the user trained on, not the UTC day.
export const localDay = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
