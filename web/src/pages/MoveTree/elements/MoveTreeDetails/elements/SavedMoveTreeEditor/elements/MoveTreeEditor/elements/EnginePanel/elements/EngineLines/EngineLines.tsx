import { Fragment } from 'react';
import { useOnRemoved } from '../../../../../../../../../../../../shared/useOnRemoved/useOnRemoved';
import type { EngineLine } from '../../../../shared/EngineLine/EngineLine';
import { formatScore } from '../../../../shared/formatScore/formatScore';
import { numberedMoves } from './elements/numberedMoves/numberedMoves';
import './EngineLines.css';

type EngineLinesProps = {
  fen: string;
  lines: EngineLine[];
  onHoverLine: (index: number | undefined) => void;
};

export function EngineLines({ fen, lines, onHoverLine }: EngineLinesProps) {
  // The mouse never leaves a list that is removed from under it.
  useOnRemoved(() => onHoverLine(undefined));

  return (
    <ol
      className="engine-lines"
      aria-label="Best lines"
      onMouseLeave={() => onHoverLine(undefined)}
    >
      {lines.map(({ score, moves }, index) => (
        <li
          key={moves[0]}
          className="engine-lines-line"
          onMouseEnter={() => onHoverLine(index)}
        >
          <span className="engine-lines-score">{formatScore(score)}</span>
          <span className="engine-lines-moves">
            {numberedMoves(fen, moves).map(({ san, number }, ply) => (
              <Fragment key={ply}>
                {number && (
                  <span className="engine-lines-number">{number} </span>
                )}
                {ply === 0 ? <strong>{san}</strong> : san}{' '}
              </Fragment>
            ))}
          </span>
        </li>
      ))}
    </ol>
  );
}
