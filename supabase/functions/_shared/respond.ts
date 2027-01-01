import { corsHeaders } from './corsHeaders.ts';

export const respond = (body: object, status: number) =>
  Response.json(body, { status, headers: corsHeaders });
