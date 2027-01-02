import type { HexMove } from 'chess.ts/dist/types.js';

export type MoveMatcher = (move: HexMove) => boolean;
