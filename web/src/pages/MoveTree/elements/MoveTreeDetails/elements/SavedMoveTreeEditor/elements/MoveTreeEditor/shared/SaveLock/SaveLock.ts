// Why editing is off. Busy while a save the user asked for is running.
export type SaveLock = { reason: 'failed' | 'conflict'; busy: boolean };
