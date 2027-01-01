import { useState } from 'react';
import type { EngineSettings } from '../../../../shared/EngineSettings/EngineSettings';
import { saveSettings } from './elements/saveSettings/saveSettings';
import { loadSettings } from './shared/loadSettings/loadSettings';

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
