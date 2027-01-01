import type { EngineSettings } from '../../../../../../shared/EngineSettings/EngineSettings';
import { loadSettings } from '../../shared/loadSettings/loadSettings';
import { savedSchema } from '../../shared/savedSchema/savedSchema';
import { STORAGE_KEY } from '../../useEngineSettings.constants';

export function saveSettings(changes: Partial<EngineSettings>) {
  const saved = savedSchema.parse({ ...loadSettings(), ...changes });
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  } catch {
    // Storage is blocked or full: the settings last until the page closes.
  }
}
