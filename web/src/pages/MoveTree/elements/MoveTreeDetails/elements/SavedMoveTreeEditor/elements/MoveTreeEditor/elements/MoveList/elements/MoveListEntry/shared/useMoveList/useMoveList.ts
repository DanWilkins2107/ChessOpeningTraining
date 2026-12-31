import { useContext } from 'react';
import { MoveListContext } from '../../../../shared/MoveListContext/MoveListContext';

export function useMoveList() {
  const actions = useContext(MoveListContext);
  if (!actions) throw new Error('Move list buttons must be inside a MoveList');
  return actions;
}
