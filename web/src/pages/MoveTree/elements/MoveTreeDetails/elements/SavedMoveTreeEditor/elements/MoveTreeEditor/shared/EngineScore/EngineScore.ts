// From white's side: positive when white is ahead, or mates in that many moves.
export type EngineScore = { centipawns: number } | { mate: number };
