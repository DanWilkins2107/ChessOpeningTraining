export const SaveEventType = {
  Chose: 'chose',
  SaveDelayEnded: 'saveDelayEnded',
  SaveSucceeded: 'saveSucceeded',
  SaveFailed: 'saveFailed',
} as const;

export type SaveEventType = (typeof SaveEventType)[keyof typeof SaveEventType];
