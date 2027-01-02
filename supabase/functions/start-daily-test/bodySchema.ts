import { z } from 'npm:zod@4.5.4';
import { daySchema } from '../_shared/daySchema.ts';

export const bodySchema = z.object({ day: daySchema });
