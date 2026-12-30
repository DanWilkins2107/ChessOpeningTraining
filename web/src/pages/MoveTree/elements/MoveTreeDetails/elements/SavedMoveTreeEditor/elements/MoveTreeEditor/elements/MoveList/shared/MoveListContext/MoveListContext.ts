import { createContext } from 'react';

type MoveListActions = {
  goTo: (line: string[]) => void;
  editComment: (line: string[]) => void;
  canEditComments: boolean;
  // Returns the function that forgets the button.
  registerMoveButton: (line: string[], button: HTMLButtonElement) => () => void;
};

const noop = () => {};

// Outside a MoveList the buttons do nothing.
export const MoveListContext = createContext<MoveListActions>({
  goTo: noop,
  editComment: noop,
  canEditComments: false,
  registerMoveButton: () => noop,
});
