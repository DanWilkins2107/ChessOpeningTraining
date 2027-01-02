import type { SaveEventType } from '../SaveEventType/SaveEventType';

export type SaveEvent =
  | { type: typeof SaveEventType.Chose; value: boolean; loadedValue: boolean }
  | { type: Exclude<SaveEventType, typeof SaveEventType.Chose> };
