import { createContext } from 'react';

type MoveListActions = {
  goTo: (line: string[]) => void;
  editComment: (line: string[]) => void;
  canEditComments: boolean;
  // Returns the function that forgets the button.
  registerMoveButton: (line: string[], button: HTMLButtonElement) => () => void;
};

export const MoveListContext = createContext<MoveListActions | null>(null);
