import { Chess } from 'chess.ts';
import { useState } from 'react';
import { isSaveableFen } from './shared/isSaveableFen/isSaveableFen';
import { startFenError } from './elements/startFenError/startFenError';
import { tidyStartFen } from './elements/tidyStartFen/tidyStartFen';
import type { StartOption } from '../../shared/StartOption/StartOption';

const STANDARD_FEN = new Chess().fen();

export function useStartPosition() {
  const [option, setOption] = useState<StartOption>('standard');
  // Kept through a change of option, so nothing typed is lost.
  const [fen, setFen] = useState('');
  const [lastValidFen, setLastValidFen] = useState(STANDARD_FEN);
  const [fenError, setFenError] = useState<string>();
  const usesFen = option === 'fen';

  return {
    option,
    fen,
    fenError,
    // The last position typed in full, so the board holds still while a FEN is
    // edited.
    shownFen: usesFen ? lastValidFen : STANDARD_FEN,
    pickOption: (next: StartOption) => {
      setOption(next);
      setFenError(undefined);
    },
    typeFen: (typed: string) => {
      setFen(typed);
      setFenError(undefined);
      if (isSaveableFen(typed)) setLastValidFen(typed.trim());
    },
    // Whether a tree can start here. If not, the error says why.
    checkCanStart: () => {
      const problem = usesFen ? startFenError(fen) : undefined;
      setFenError(problem);
      return problem === undefined;
    },
    // Undefined is the standard start. Only for a position that passes
    // checkCanStart.
    fenToSave: () => {
      const tidied = usesFen ? tidyStartFen(fen) : STANDARD_FEN;
      return tidied === STANDARD_FEN ? undefined : tidied;
    },
  };
}
