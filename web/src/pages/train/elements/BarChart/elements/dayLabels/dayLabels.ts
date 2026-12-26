const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString('en-GB', options);

export const dayLabels = (daysAgo: number) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return {
    short: daysAgo === 0 ? 'Today' : format(date, { weekday: 'short' }),
    long: format(date, { weekday: 'long', day: 'numeric', month: 'long' }),
  };
};
