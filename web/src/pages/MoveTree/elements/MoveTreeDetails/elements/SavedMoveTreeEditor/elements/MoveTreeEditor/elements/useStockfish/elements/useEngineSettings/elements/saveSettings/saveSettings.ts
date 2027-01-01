import type { EngineSettings } from '../../../../../../shared/EngineSettings/EngineSettings';
import { loadSettings } from '../../shared/loadSettings/loadSettings';
import { savedSettingsSchema } from '../../shared/savedSettingsSchema/savedSettingsSchema';
import { STORAGE_KEY } from '../../useEngineSettings.constants';

export function saveSettings(changes: Partial<EngineSettings>) {
  const saved = savedSettingsSchema.parse({ ...loadSettings(), ...changes });
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  } catch {
    // Storage is blocked or full: the settings last until the page closes.
  }
}
