import type { SaveStatus } from '../../../../shared/SaveStatus/SaveStatus';

type Choice = { chosen: boolean; storedValue: boolean };

type Untouched = typeof SaveStatus.Untouched;
type Saving = typeof SaveStatus.Saving;

export type SaveState =
  | { status: Untouched; chosen?: undefined }
  | (Choice & { status: Exclude<SaveStatus, Untouched | Saving> })
  | (Choice & { status: Saving; valueBeingSent: boolean });
