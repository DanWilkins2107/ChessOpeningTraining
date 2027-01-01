import type { EngineLine } from '../EngineLine/EngineLine';
import type { EngineSettings } from '../EngineSettings/EngineSettings';

export type Engine = {
  settings: EngineSettings;
  changeSettings: (changes: Partial<EngineSettings>) => void;
  // Stockfish couldn't load, or crashed.
  failed: boolean;
  // Null once Stockfish has given its first lines.
  downloadPercent: number | null;
  depth: number;
  searching: boolean;
  // Best first.
  lines: EngineLine[];
};
