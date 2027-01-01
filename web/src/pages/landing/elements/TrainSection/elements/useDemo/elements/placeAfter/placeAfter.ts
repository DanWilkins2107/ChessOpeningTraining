import type { Place } from '../../shared/Place/Place';
import { lastStep } from '../../shared/lastStep/lastStep';
import { SCENES } from '../../shared/scenes/scenes.constants';

export function placeAfter(
  { scene, step }: Place,
  repeatsOpenMode: boolean,
): Place {
  if (step < lastStep(scene)) return { scene, step: step + 1 };
  const next = repeatsOpenMode
    ? SCENES[scene].mode
    : (scene + 1) % SCENES.length;
  return { scene: next, step: 0 };
}
