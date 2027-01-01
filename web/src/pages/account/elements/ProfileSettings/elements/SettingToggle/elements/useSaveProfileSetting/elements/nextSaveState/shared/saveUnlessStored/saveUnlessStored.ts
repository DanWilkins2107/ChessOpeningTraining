import { SaveStatus } from '../../../../../../shared/SaveStatus/SaveStatus';
import type { SaveState } from '../../../../shared/SaveState/SaveState';

export function saveUnlessStored(
  statusIfStored: typeof SaveStatus.Unchanged | typeof SaveStatus.Saved,
  chosen: boolean,
  storedValue: boolean,
): SaveState {
  return chosen === storedValue
    ? { status: statusIfStored, chosen, storedValue }
    : {
        status: SaveStatus.Saving,
        chosen,
        storedValue,
        valueBeingSent: chosen,
      };
}
