import type { EngineLine } from '../EngineLine/EngineLine';
import type { EngineSettings } from '../EngineSettings/EngineSettings';

export type Engine = {
  settings: EngineSettings;
  changeSettings: (changes: Partial<EngineSettings>) => void;
  depth: number;
  searching: boolean;
  // Best first.
  lines: EngineLine[];
};
