export const SaveStatus = {
  Untouched: 'untouched',
  Waiting: 'waiting',
  Unchanged: 'unchanged',
  Saving: 'saving',
  Saved: 'saved',
  Failed: 'failed',
} as const;

export type SaveStatus = (typeof SaveStatus)[keyof typeof SaveStatus];
