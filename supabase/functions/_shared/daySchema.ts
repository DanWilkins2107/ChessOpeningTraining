import { z } from 'npm:zod@4.5.4';
import { isWithinADayOfToday } from './isWithinADayOfToday.ts';

export const daySchema = z.iso
  .date()
  // The client sends its local date, and every timezone's date is within a day of UTC's.
  .refine(isWithinADayOfToday, 'Day must be within a day of today');
