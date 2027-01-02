import { useState } from 'react';
import { isSaveableFen } from './shared/isSaveableFen/isSaveableFen';
import { startFenError } from './elements/startFenError/startFenError';
import { tidyStartFen } from './elements/tidyStartFen/tidyStartFen';
import { STANDARD_FEN } from '../standardFen/standardFen.constants';
import type { StartOption } from '../StartOption/StartOption';

export function useStartPosition(savedFen: string | null = null) {
  const [option, setOption] = useState<StartOption>(
    savedFen ? 'setup' : 'standard',
  );
  // Kept through a change of option, so nothing typed is lost.
  const [fen, setFen] = useState(savedFen ?? '');
  // The last position set up on the board or typed in full, so the board holds
  // still while a FEN is edited, and each option carries on from the other.
  const [customFen, setCustomFen] = useState(savedFen ?? STANDARD_FEN);
  const [problem, setProblem] = useState<string>();
  const chosenFen = { standard: STANDARD_FEN, setup: customFen, fen }[option];

  return {
    option,
    fen,
    problem,
    shownFen: option === 'standard' ? STANDARD_FEN : customFen,
    pickOption: (next: StartOption) => {
      setOption(next);
      setProblem(undefined);
    },
    setUp: (next: string) => {
      setCustomFen(next);
      setFen(next);
      setProblem(undefined);
    },
    typeFen: (typed: string) => {
      setFen(typed);
      setProblem(undefined);
      // Not loaded, as chess.ts throws on two kings of one colour.
      if (isSaveableFen(typed)) setCustomFen(typed.trim().replace(/\s+/g, ' '));
    },
    checkCanStart: () => {
      const validationError = startFenError(chosenFen);
      setProblem(validationError);
      return validationError === undefined;
    },
    // False for a position that can't be saved, so trying to says what's wrong.
    isUnchanged: () =>
      startFenError(chosenFen) === undefined &&
      tidyStartFen(chosenFen) === tidyStartFen(savedFen ?? STANDARD_FEN),
    // Undefined is the standard start. Only for a position that passes
    // checkCanStart.
    fenToSave: () => {
      const tidied = tidyStartFen(chosenFen);
      return tidied === STANDARD_FEN ? undefined : tidied;
    },
  };
}
