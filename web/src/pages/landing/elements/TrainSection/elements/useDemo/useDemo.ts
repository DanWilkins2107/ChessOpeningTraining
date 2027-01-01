import { useEffect, useEffectEvent, useState } from 'react';
import { prefersReducedMotion } from '../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { placeAfter } from './elements/placeAfter/placeAfter';
import type { Place } from './shared/Place/Place';
import { lastStep } from './shared/lastStep/lastStep';
import { SCENES } from './shared/scenes/scenes.constants';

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
