const pad = (value: number) => String(value).padStart(2, '0');

export const localDay = (date: Date) =>
  // Training is counted by the user's own day, not the UTC day.
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
