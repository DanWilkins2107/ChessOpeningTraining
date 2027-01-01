import type { Engine } from './Engine';

export const buildEngine = (overrides: Partial<Engine> = {}): Engine => ({
  settings: { on: true, lines: 2, maxDepth: 30, memoryMb: 64 },
  changeSettings: () => {},
  failed: false,
  downloadPercent: null,
  depth: 12,
  searching: true,
  lines: [
    { score: { centipawns: 34 }, moves: ['e4', 'e5', 'Nf3'] },
    { score: { centipawns: -8 }, moves: ['d4', 'd5'] },
  ],
  ...overrides,
});
