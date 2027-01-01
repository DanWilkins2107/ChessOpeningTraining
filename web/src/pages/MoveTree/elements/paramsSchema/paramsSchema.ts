import { z } from '../../../../z';

export const paramsSchema = z.object({ moveTreeId: z.uuid() });
