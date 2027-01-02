import {
  DEFAULT_SAVED_SETTINGS,
  STORAGE_KEY,
} from '../../useEngineSettings.constants';
import { savedSettingsSchema } from '../savedSettingsSchema/savedSettingsSchema';

export function loadSettings() {
  try {
    return savedSettingsSchema.parse(
      JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null'),
    );
  } catch {
    // Not JSON, or the browser blocks storage.
    return DEFAULT_SAVED_SETTINGS;
  }
}
