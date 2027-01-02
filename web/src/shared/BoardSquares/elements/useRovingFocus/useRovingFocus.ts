import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { ARROW_STEPS } from './useRovingFocus.constants';
import { clampToBoard } from './elements/clampToBoard/clampToBoard';

export function useRovingFocus(firstSquare: string) {
  const grid = useRef<HTMLDivElement>(null);
  const [tabStop, setTabStop] = useState(firstSquare);

  const focusSquareAt = (row: number, column: number) => {
    const rowElement = grid.current!.children[clampToBoard(row)];
    // as-reason: DOM children are typed as Element, but every square the grid
    // renders is an HTMLElement, which is what has focus().
    (rowElement.children[clampToBoard(column)] as HTMLElement).focus();
  };

  const focusProps = (square: string, row: number, column: number) => ({
    tabIndex: square === tabStop ? 0 : -1,
    onFocus: () => setTabStop(square),
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        event.currentTarget.click();
        return;
      }
      const step = ARROW_STEPS[event.key];
      if (step === undefined) return;
      event.preventDefault();
      focusSquareAt(row + step[0], column + step[1]);
    },
  });

  return { grid, focusProps };
}
