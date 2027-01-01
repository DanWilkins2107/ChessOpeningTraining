import { DAY_MS } from './isWithinADayOfToday.constants.ts';

export const isWithinADayOfToday = (day: string) =>
  Math.abs(
    Date.parse(day) - Date.parse(new Date().toISOString().slice(0, 10)),
  ) <= DAY_MS;
