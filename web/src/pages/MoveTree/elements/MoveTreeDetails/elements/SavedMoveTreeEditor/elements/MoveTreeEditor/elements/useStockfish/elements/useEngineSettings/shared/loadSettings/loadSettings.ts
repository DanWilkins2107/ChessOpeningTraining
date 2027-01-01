import { DEFAULTS, STORAGE_KEY } from '../../useEngineSettings.constants';
import { savedSchema } from '../savedSchema/savedSchema';

export function loadSettings() {
  try {
    return savedSchema.parse(
      JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null'),
    );
  } catch {
    // Not JSON, or the browser blocks storage.
    return DEFAULTS;
  }
}
