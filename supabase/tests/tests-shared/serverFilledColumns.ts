import { randomTimestamp } from './randomTimestamp';

export const SERVER_FILLED_COLUMNS = [
  ['id', crypto.randomUUID()],
  ['created_at', randomTimestamp()],
  ['owner_id', crypto.randomUUID()],
  ['position', 5],
];
