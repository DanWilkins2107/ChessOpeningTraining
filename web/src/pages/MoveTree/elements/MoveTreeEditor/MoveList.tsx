import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import type { MoveNode } from '../../../../elements/MoveNode/MoveNode';
import './MoveList.css';

export type MoveListVariant = 'blocks' | 'text';

type Props = {
  tree: MoveNode[];
  current: string[];
  onJump: (line: string[]) => void;
  variant: MoveListVariant;
};

const sameLine = (a: string[], b: string[]) =>
  a.length === b.length && a.every((san, i) => san === b[i]);

const numberFor = (ply: number) => Math.floor(ply / 2) + 1;

// Main line as two-column rows. Where it branches, the row breaks and the sidelines
// go underneath: as small blocks ("blocks") or as PGN text ("text").
export function MoveList({ tree, current, onJump, variant }: Props) {
  const currentRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    currentRef.current?.scrollIntoView({ block: 'center' });
  }, [current]);

  let key = 0;
  const moveButton = (san: string, line: string[], className: string) => {
    const isCurrent = sameLine(line, current);
    return (
      <button
        key={key++}
        type="button"
        ref={isCurrent ? currentRef : undefined}
        className={className}
        aria-current={isCurrent ? 'true' : undefined}
        onClick={() => onJump(line)}
      >
        {san}
      </button>
    );
  };

  // A sideline as small blocks. Nested sidelines break onto their own indented rows.
  const blocks = (nodes: MoveNode[], before: string[]): ReactNode[] => {
    const out: ReactNode[] = [];
    let row: ReactNode[] = [];
    const flush = () => {
      if (row.length > 0)
        out.push(
          <div key={key++} className="move-blocks-row">
            {row}
          </div>,
        );
      row = [];
    };
    let showNumber = true;
    let siblings = nodes;
    let line = before;
    while (siblings.length > 0) {
      const [main, ...sides] = siblings;
      const ply = line.length;
      const white = ply % 2 === 0;
      if (white || showNumber)
        row.push(
          <span key={key++} className="move-blocks-number">
            {white ? `${numberFor(ply)}.` : `${numberFor(ply)}…`}
          </span>,
        );
      row.push(moveButton(main.san, [...line, main.san], 'move-block'));
      showNumber = false;
      if (sides.length > 0) {
        flush();
        for (const side of sides)
          out.push(
            <div key={key++} className="move-blocks-nested">
              {blocks([side], line)}
            </div>,
          );
        showNumber = true;
      }
      line = [...line, main.san];
      siblings = main.children;
    }
    flush();
    return out;
  };

  // A sideline as PGN text, nested sidelines in brackets.
  const text = (nodes: MoveNode[], before: string[]): ReactNode[] => {
    const out: ReactNode[] = [];
    let showNumber = true;
    let siblings = nodes;
    let line = before;
    while (siblings.length > 0) {
      const [main, ...sides] = siblings;
      const ply = line.length;
      const white = ply % 2 === 0;
      out.push(
        <span key={key++} className="move-text-item">
          {(white || showNumber) && (
            <span className="move-text-number">
              {white ? `${numberFor(ply)}.` : `${numberFor(ply)}…`}
            </span>
          )}
          {moveButton(main.san, [...line, main.san], 'move-text-move')}
        </span>,
      );
      showNumber = false;
      for (const side of sides)
        out.push(
          <span key={key++} className="move-text-inline">
            ({text([side], line)})
          </span>,
        );
      if (sides.length > 0) showNumber = true;
      line = [...line, main.san];
      siblings = main.children;
    }
    return out;
  };

  const sideline = (side: MoveNode, line: string[]) =>
    variant === 'blocks' ? (
      <div key={key++} className="move-list-variation move-blocks">
        {blocks([side], line)}
      </div>
    ) : (
      <p key={key++} className="move-list-variation move-text">
        {text([side], line)}
      </p>
    );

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
        {row.black ?? (
          <span className="move-list-gap">{row.white ? '…' : ''}</span>
        )}
      </div>,
    );
    open = null;
  };

  let siblings = tree;
  let line: string[] = [];
  while (siblings.length > 0) {
    const [main, ...sides] = siblings;
    const ply = line.length;
    const button = moveButton(main.san, [...line, main.san], 'move-list-move');
    if (ply % 2 === 0) {
      closeRow();
      open = { number: numberFor(ply), white: button };
    } else {
      if (!open) open = { number: numberFor(ply) };
      open.black = button;
    }
    if (sides.length > 0) {
      closeRow();
      for (const side of sides) out.push(sideline(side, line));
    } else if (ply % 2 === 1) closeRow();
    line = [...line, main.san];
    siblings = main.children;
  }
  closeRow();

  return (
    <div className="move-list" aria-label="Moves">
      {out}
    </div>
  );
}
