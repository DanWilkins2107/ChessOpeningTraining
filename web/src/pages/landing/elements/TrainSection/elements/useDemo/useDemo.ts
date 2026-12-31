import { useEffect, useEffectEvent, useState } from 'react';
import { prefersReducedMotion } from '../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import {
  TRAINING_MODES,
  type DemoFrame,
} from '../../shared/trainingModes/trainingModes.constants';
import { COMEBACK } from './elements/comeback/comeback.constants';

type Scene = { mode: number; note?: string; frames: DemoFrame[] };

// Each mode's scene has the same index as the mode.
const SCENES: Scene[] = [
  ...TRAINING_MODES.map(({ frames }, mode) => ({ mode, frames })),
  COMEBACK,
];

type Place = { scene: number; step: number };

const lastStep = (scene: number) => SCENES[scene].frames.length - 1;

function placeAfter({ scene, step }: Place, repeatsOpenMode: boolean): Place {
  if (step < lastStep(scene)) return { scene, step: step + 1 };
  const next = repeatsOpenMode
    ? SCENES[scene].mode
    : (scene + 1) % SCENES.length;
  return { scene: next, step: 0 };
}

// Plays each mode in turn once started, on a loop. Opening a mode yourself
// repeats that one instead, so you can read it. With reduced motion nothing
// plays, and each mode shows its last frame.
export function useDemo(started: boolean) {
  const [reducedMotion] = useState(prefersReducedMotion);
  const startOf = (scene: number): Place => ({
    scene,
    step: reducedMotion ? lastStep(scene) : 0,
  });
  const [place, setPlace] = useState(() => startOf(0));
  const [repeatsOpenMode, setRepeatsOpenMode] = useState(false);
  const { mode, note, frames } = SCENES[place.scene];
  const frame = frames[place.step];

  // Clicking the open mode mustn't restart the timer, so the effect can't
  // depend on repeatsOpenMode.
  const showPlaceAfter = useEffectEvent((current: Place) =>
    setPlace(placeAfter(current, repeatsOpenMode)),
  );

  useEffect(() => {
    if (!started || reducedMotion) return;
    const timer = setTimeout(() => showPlaceAfter(place), frame.ms);
    return () => clearTimeout(timer);
  }, [started, reducedMotion, place, frame]);

  const openMode = (picked: number) => {
    setRepeatsOpenMode(true);
    if (picked !== mode) setPlace(startOf(picked));
  };

  return { mode, note, frame, openMode };
}
