export type EngineSettings = {
  on: boolean;
  lines: number;
  // null searches until it is stopped.
  maxDepth: number | null;
  memoryMb: number;
};
