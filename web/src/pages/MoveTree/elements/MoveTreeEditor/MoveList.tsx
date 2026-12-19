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

const numberFor = (ply: number) => Math.floor(ply / 2) + 1;

// Every line, main or side, as two-column rows: number, white, black. Where a line
// branches the row breaks and each sideline goes underneath, indented one level.
export function MoveList({ tree, current, onJump }: Props) {
  const currentRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    currentRef.current?.scrollIntoView({ block: 'nearest' });
  }, [current]);

  let key = 0;
  const moveButton = (san: string, line: string[]) => {
    const isCurrent = sameLine(line, current);
    return (
      <button
        type="button"
        ref={isCurrent ? currentRef : undefined}
        className="move-list-move"
        aria-current={isCurrent ? 'true' : undefined}
        onClick={() => onJump(line)}
      >
        {san}
      </button>
    );
  };

  const rows = (nodes: MoveNode[], before: string[], depth: number) => {
    const out: ReactNode[] = [];
    let open: { number: number; white?: ReactNode; black?: ReactNode } | null =
      null;
    const closeRow = () => {
      if (!open) return;
      const row = open;
      out.push(
        <div key={key++} className="move-list-row">
          <span className="move-list-number">{row.number}.</span>
          {row.white ?? <span className="move-list-gap">…</span>}
          {row.black ?? <span className="move-list-gap" />}
        </div>,
      );
      open = null;
    };

    let siblings = nodes;
    let line = before;
    while (siblings.length > 0) {
      const [main, ...sides] = siblings;
      const ply = line.length;
      const button = moveButton(main.san, [...line, main.san]);
      if (ply % 2 === 0) {
        closeRow();
        open = { number: numberFor(ply), white: button };
      } else {
        if (!open) open = { number: numberFor(ply) };
        open.black = button;
      }
      if (sides.length > 0) {
        closeRow();
        for (const side of sides)
          out.push(
            <div
              key={key++}
              className={`move-list-variation move-list-depth-${Math.min(depth + 1, 3)}`}
            >
              {rows([side], line, depth + 1)}
            </div>,
          );
      } else if (ply % 2 === 1) closeRow();
      line = [...line, main.san];
      siblings = main.children;
    }
    closeRow();
    return out;
  };

  return (
    <div className="move-list" aria-label="Moves">
      {rows(tree, [], 0)}
    </div>
  );
}
