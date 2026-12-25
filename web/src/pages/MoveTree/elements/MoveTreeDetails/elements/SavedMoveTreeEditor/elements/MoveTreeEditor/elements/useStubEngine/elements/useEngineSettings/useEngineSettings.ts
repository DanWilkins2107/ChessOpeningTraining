import { useState } from 'react';
import { z } from '../../../../../../../../../../../../z';
import { engineSettingOptions } from '../../../../shared/engineSettingOptions/engineSettingOptions';
import type { EngineSettings } from '../../../../shared/EngineSettings/EngineSettings';

const STORAGE_KEY = 'engine_settings';
const DEFAULTS = { lines: 3, maxDepth: 30, memoryMb: 64 };

// Leaves out the on/off switch, so the engine always starts off.
const savedSchema = z
  .object({
    lines: z.literal(engineSettingOptions.lines).catch(DEFAULTS.lines),
    maxDepth: z.literal(engineSettingOptions.maxDepth).catch(DEFAULTS.maxDepth),
    memoryMb: z.literal(engineSettingOptions.memoryMb).catch(DEFAULTS.memoryMb),
  })
  .catch(DEFAULTS);

export function useEngineSettings() {
  const [settings, setSettings] = useState<EngineSettings>(() => ({
    on: false,
    ...loadSettings(),
  }));

  const changeSettings = (changes: Partial<EngineSettings>) => {
    setSettings((current) => ({ ...current, ...changes }));
    saveSettings(changes);
  };

  return { settings, changeSettings };
}

function loadSettings() {
  try {
    return savedSchema.parse(
      JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null'),
    );
  } catch {
    // Not JSON, or the browser blocks storage.
    return DEFAULTS;
  }
}

function saveSettings(changes: Partial<EngineSettings>) {
  const saved = savedSchema.parse({ ...loadSettings(), ...changes });
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  } catch {
    // Storage is blocked or full: the settings last until the page closes.
  }
}
