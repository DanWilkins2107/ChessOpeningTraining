import { useState } from 'react';
import { isSaveableFen } from './shared/isSaveableFen/isSaveableFen';
import { startFenError } from './elements/startFenError/startFenError';
import { tidyStartFen } from './elements/tidyStartFen/tidyStartFen';
import { STANDARD_FEN } from '../../shared/standardFen/standardFen.constants';
import type { StartOption } from '../../shared/StartOption/StartOption';

export function useStartPosition() {
  const [option, setOption] = useState<StartOption>('standard');
  const [fen, setFen] = useState('');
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
      setFen(next);
      setProblem(undefined);
    },
    typeFen: (typed: string) => {
      setFen(typed);
      setProblem(undefined);
      if (isSaveableFen(typed)) setCustomFen(typed.trim().replace(/\s+/g, ' '));
    },
    checkCanStart: () => {
      const validationError = startFenError(chosenFen);
      setProblem(validationError);
      return validationError === undefined;
    },
    fenToSave: () => {
      const tidied = tidyStartFen(chosenFen);
      return tidied === STANDARD_FEN ? undefined : tidied;
    },
  };
}
