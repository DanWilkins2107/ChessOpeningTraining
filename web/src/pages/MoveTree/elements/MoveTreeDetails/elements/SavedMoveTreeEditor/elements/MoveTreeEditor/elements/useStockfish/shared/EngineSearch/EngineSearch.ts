import type { EngineSettings } from '../../../../shared/EngineSettings/EngineSettings';

export type EngineSearch = Omit<EngineSettings, 'on'> & { fen: string };
