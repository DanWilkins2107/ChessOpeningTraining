import {
  TRAINING_MODES,
  type DemoFrame,
} from '../../../../shared/trainingModes/trainingModes.constants';
import { COMEBACK } from './elements/comeback/comeback.constants';

type Scene = { mode: number; note?: string; frames: DemoFrame[] };

// Each mode's scene has the same index as the mode.
export const SCENES: Scene[] = [
  ...TRAINING_MODES.map(({ frames }, mode) => ({ mode, frames })),
  COMEBACK,
];
