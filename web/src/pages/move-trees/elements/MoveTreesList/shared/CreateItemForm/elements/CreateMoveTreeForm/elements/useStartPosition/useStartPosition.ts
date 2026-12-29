import { Chess } from 'chess.ts';
import { useState } from 'react';
import { isSaveableFen } from './shared/isSaveableFen/isSaveableFen';
import { startFenError } from './elements/startFenError/startFenError';
import { tidyStartFen } from './elements/tidyStartFen/tidyStartFen';
import { STANDARD_FEN } from '../../shared/standardFen/standardFen.constants';
import type { StartOption } from '../../shared/StartOption/StartOption';

export function useStartPosition() {
  const [option, setOption] = useState<StartOption>('standard');
  // Kept through a change of option, so nothing typed is lost.
  const [fen, setFen] = useState('');
  // The last position set up on the board or typed in full, so the board holds
  // still while a FEN is edited, and each option carries on from the other.
  const [customFen, setCustomFen] = useState(STANDARD_FEN);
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
      setFen(next === STANDARD_FEN ? '' : next);
      setProblem(undefined);
    },
    typeFen: (typed: string) => {
      setFen(typed);
      setProblem(undefined);
      // chess.ts writes it back with single spaces.
      if (isSaveableFen(typed)) setCustomFen(new Chess(typed.trim()).fen());
    },
    // Whether a tree can start here. If not, the problem says why.
    checkCanStart: () => {
      const found = startFenError(chosenFen);
      setProblem(found);
      return found === undefined;
    },
    // Undefined is the standard start. Only for a position that passes
    // checkCanStart.
    fenToSave: () => {
      const tidied = tidyStartFen(chosenFen);
      return tidied === STANDARD_FEN ? undefined : tidied;
    },
  };
}
