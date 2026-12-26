import { useMemo, useState } from 'react';
import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { Board } from '../../../elements/Board/Board';
import { Button } from '../../../shared/Button/Button';
import { linePosition } from '../../../shared/linePosition/linePosition';
import { Side } from '../../../shared/Side/Side';
import { AS_WHITE } from '../shared/openings';
import { SaveForm } from '../shared/SaveForm';

// Faked: a real build would ask the opening book.
const POPULAR: Record<string, string[]> = {
  '': ['e4', 'd4', 'Nf3', 'c4'],
  e4: ['e5', 'c5', 'e6', 'c6'],
  'e4 e5': ['Nf3', 'Nc3', 'Bc4'],
  'e4 e5 Nf3': ['Nc6', 'd6', 'Nf6'],
  'e4 e5 Nf3 Nc6': ['Bb5', 'Bc4', 'd4'],
  'e4 e5 Nf3 Nc6 Bc4': ['Bc5', 'Nf6', 'Be7'],
  'e4 e5 Nf3 Nc6 Bc4 Bc5': ['c3', 'O-O', 'd3'],
  'e4 e5 Nf3 Nc6 Bc4 Nf6': ['d3', 'Ng5', 'd4'],
  'e4 c5': ['Nf3', 'Nc3', 'c3'],
  d4: ['Nf6', 'd5', 'e6'],
  'd4 d5': ['c4', 'Nf3', 'Bf4'],
};

const startsWith = (line: string[], start: string[]) =>
  start.every((san, i) => line[i] === san);

const nameOf = (line: string[]) =>
  AS_WHITE.find(({ moves }) => startsWith(line, moves))?.name;

// A branch only writes out the moves that differ from the lines above it.
const ownMoves = (lines: string[][], row: number) => {
  const above = lines.slice(0, row);
  return lines[row]
    .map((san, i) => ({ san, i, upTo: lines[row].slice(0, i + 1) }))
    .filter(({ upTo }) => !above.some((line) => startsWith(line, upTo)));
};

const moveLabel = (san: string, i: number, first: boolean) => {
  if (i % 2 === 0) return `${i / 2 + 1}.${san}`;
  return first ? `${(i + 1) / 2}…${san}` : san;
};

export function BuildFirst() {
  const [lines, setLines] = useState<string[][]>([]);
  const [path, setPath] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const position = useMemo(() => linePosition(path), [path]);
  const name = lines.map(nameOf).find(Boolean);
  const moveCount = lines.flatMap((_, row) => ownMoves(lines, row)).length;

  const add = (san: string) => {
    const next = [...path, san];
    setPath(next);
    if (lines.some((line) => startsWith(line, next))) return;
    const extended = lines.findIndex(
      (line) => line.length === path.length && startsWith(line, path),
    );
    setLines(
      extended === -1
        ? [...lines, next]
        : lines.map((line, row) => (row === extended ? next : line)),
    );
  };
  const play = (move: PartialMove) => {
    const chess = new Chess();
    for (const san of path) chess.move(san);
    add(chess.move(move)!.san);
  };

  const popular = POPULAR[path.join(' ')];

  return (
    <div className="build-first">
      <div className="build-first-intro">
        <h1 className="landing-title-small">What do you play as White?</h1>
        <p>
          Play your opening on the board, both sides. We’ll keep the moves, then
          test you on them.
        </p>
      </div>
      <div className="build-first-board">
        <Board
          position={position}
          orientation={Side.White}
          animatePieces
          showMoveHints
          onMove={play}
        />
      </div>
      <section className="landing-card build-first-panel">
        {saving ? (
          <>
            <SaveForm
              heading={`Save your ${name ?? 'move tree'}`}
              lead={`${moveCount} moves so far. Sign up to keep them and start training.`}
              action="Sign up and save"
              kept={`Your ${name ?? 'move tree'} will be in your repertoire, all ${moveCount} moves.`}
            />
            <button
              type="button"
              className="landing-text-button"
              onClick={() => setSaving(false)}
            >
              Keep adding moves
            </button>
          </>
        ) : (
          <>
            <h2>{name ?? 'Your first move tree'}</h2>
            <div className="build-first-lines">
              {lines.length === 0 && (
                <p className="landing-muted">Your moves will show here.</p>
              )}
              {lines.map((_, row) => (
                <p key={row}>
                  {ownMoves(lines, row).map(({ san, i, upTo }, nth) => (
                    <button
                      key={i}
                      type="button"
                      aria-pressed={
                        upTo.length === path.length && startsWith(path, upTo)
                      }
                      onClick={() => setPath(upTo)}
                    >
                      {moveLabel(san, i, nth === 0)}
                    </button>
                  ))}
                </p>
              ))}
            </div>
            <div className="build-first-popular">
              <h3>
                {path.length % 2 === 0 ? 'Your move' : 'What might they reply?'}
              </h3>
              <div>
                {popular?.map((san) => (
                  <button
                    key={san}
                    type="button"
                    className="build-first-move"
                    onClick={() => add(san)}
                  >
                    {san}
                  </button>
                )) ?? (
                  <span className="landing-muted">
                    Play a move on the board.
                  </span>
                )}
              </div>
            </div>
            <div className="build-first-actions">
              <Button
                variant="secondary"
                disabled={path.length === 0}
                onClick={() => setPath(path.slice(0, -1))}
              >
                Back a move
              </Button>
              <Button disabled={moveCount < 3} onClick={() => setSaving(true)}>
                Save
              </Button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
