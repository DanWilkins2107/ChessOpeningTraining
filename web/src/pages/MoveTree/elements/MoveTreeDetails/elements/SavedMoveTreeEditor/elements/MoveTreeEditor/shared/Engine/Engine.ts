import type { EngineLine } from '../EngineLine/EngineLine';
import type { EngineSettings } from '../EngineSettings/EngineSettings';

export type Engine = {
  settings: EngineSettings;
  changeSettings: (changes: Partial<EngineSettings>) => void;
  failed: boolean;
  loaded: boolean;
  depth: number;
  searching: boolean;
  lines: EngineLine[];
};
