import type { EngineScore } from '../../../../../../shared/EngineScore/EngineScore';

// Subtracted from 0, as negating 0 gives -0.
export const negated = (score: EngineScore): EngineScore =>
  'mate' in score
    ? { mate: 0 - score.mate }
    : { centipawns: 0 - score.centipawns };
