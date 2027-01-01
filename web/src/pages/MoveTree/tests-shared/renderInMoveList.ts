import { render } from '@testing-library/react';
import { createElement, type ReactNode } from 'react';
import { MoveListContext } from '../elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/elements/MoveList/shared/MoveListContext/MoveListContext';

const noop = () => {};

export function renderInMoveList(children: ReactNode) {
  const value = {
    goTo: noop,
    editComment: noop,
    canEditComments: false,
    registerMoveButton: () => noop,
  };
  return render(createElement(MoveListContext, { value }, children));
}
