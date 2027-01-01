import { formatDate } from './elements/formatDate/formatDate';

export const dayLabels = (daysAgo: number) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return {
    short: daysAgo === 0 ? 'Today' : formatDate(date, { weekday: 'short' }),
    long: formatDate(date, { weekday: 'long', day: 'numeric', month: 'long' }),
  };
};
