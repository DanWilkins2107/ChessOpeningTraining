import type { SavedMoves } from '../../../../../../../../shared/SavedMoves/SavedMoves';

export type Save = (edited: SavedMoves) => Promise<number>;
