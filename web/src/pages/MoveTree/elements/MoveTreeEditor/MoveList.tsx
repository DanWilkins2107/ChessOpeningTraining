import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import type { MoveNode } from '../../../../elements/MoveNode/MoveNode';
import './MoveList.css';

type Props = {
  tree: MoveNode[];
  current: string[];
  onJump: (line: string[]) => void;
};

const sameLine = (a: string[], b: string[]) =>
  a.length === b.length && a.every((san, i) => san === b[i]);

// Standard PGN notation: the main line runs on, each sideline in brackets after the move it replaces.
export function MoveList({ tree, current, onJump }: Props) {
  const currentRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    currentRef.current?.scrollIntoView({ block: 'nearest' });
  }, [current]);

  let key = 0;
  const move = (
    san: string,
    line: string[],
    showNumber: boolean,
  ): ReactNode => {
    const ply = line.length - 1;
    const white = ply % 2 === 0;
    const number = Math.floor(ply / 2) + 1;
    const isCurrent = sameLine(line, current);
    return (
      <span key={key++} className="move-list-item">
        {(white || showNumber) && (
          <span className="move-list-number">
            {white ? `${number}.` : `${number}…`}
          </span>
        )}
        <button
          type="button"
          ref={isCurrent ? currentRef : undefined}
          className="move-list-move"
          aria-current={isCurrent ? 'true' : undefined}
          onClick={() => onJump(line)}
        >
          {san}
        </button>
      </span>
    );
  };

  // Writes a line from `nodes`, a position's moves, the first being the main move.
  // Top level sidelines go on their own indented rows; nested ones stay inline in brackets.
  const write = (
    nodes: MoveNode[],
    before: string[],
    topLevel: boolean,
  ): ReactNode[] => {
    const out: ReactNode[] = [];
    let row: ReactNode[] = [];
    const flush = () => {
      if (row.length > 0)
        out.push(
          <p key={key++} className="move-list-main">
            {row}
          </p>,
        );
      row = [];
    };

    let showNumber = !topLevel;
    let siblings = nodes;
    let line = before;
    while (siblings.length > 0) {
      const [main, ...sides] = siblings;
      row.push(move(main.san, [...line, main.san], showNumber));
      showNumber = false;
      if (sides.length > 0) {
        if (topLevel) flush();
        for (const side of sides) {
          const variation = write([side], line, false);
          if (topLevel)
            out.push(
              <p key={key++} className="move-list-variation">
                {variation}
              </p>,
            );
          else
            row.push(
              <span key={key++} className="move-list-inline">
                ({variation})
              </span>,
            );
        }
        showNumber = true;
      }
      line = [...line, main.san];
      siblings = main.children;
    }
    if (topLevel) {
      flush();
      return out;
    }
    return row;
  };

  return (
    <div className="move-list" aria-label="Moves">
      {write(tree, [], true)}
    </div>
  );
}
