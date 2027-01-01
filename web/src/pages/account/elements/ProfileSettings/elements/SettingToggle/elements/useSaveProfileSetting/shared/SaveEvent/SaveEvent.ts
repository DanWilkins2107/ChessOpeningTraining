export type SaveEvent =
  | { type: 'chose'; value: boolean; loadedValue: boolean }
  | { type: 'saveDelayEnded' }
  | { type: 'saveSucceeded' }
  | { type: 'saveFailed' };
