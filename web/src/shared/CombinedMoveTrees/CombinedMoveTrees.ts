// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { MoveNode } from '../MoveNode/MoveNode';
import type { Side } from '../Side/Side';

// The chosen trees that share a start position, merged for each side.
export type CombinedMoveTrees = Record<Side, MoveNode[]> & { startFen: string };
