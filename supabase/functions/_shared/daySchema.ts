import { z } from 'npm:zod@4.5.4';

const DAY_MS = 86_400_000;

const isWithinADayOfToday = (day: string) =>
  Math.abs(
    Date.parse(day) - Date.parse(new Date().toISOString().slice(0, 10)),
  ) <= DAY_MS;

export const daySchema = z.iso
  .date()
  // The client sends its local date, and every timezone's date is within a day of UTC's.
  .refine(isWithinADayOfToday, 'Day must be within a day of today');
