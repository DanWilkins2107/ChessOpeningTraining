export const SaveStatus = {
  Untouched: 'untouched',
  Waiting: 'waiting',
  // A choice undone before it was sent.
  Unchanged: 'unchanged',
  Saving: 'saving',
  Saved: 'saved',
  Failed: 'failed',
} as const;

export type SaveStatus = (typeof SaveStatus)[keyof typeof SaveStatus];
