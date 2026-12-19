import './MoveList.css';

type Props = {
  line: string[];
  next: string[];
  onBack: () => void;
  onToStart: () => void;
  onJump: (ply: number) => void;
  onPlay: (san: string) => void;
};

const label = (ply: number, san: string) =>
  ply % 2 === 0 ? `${ply / 2 + 1}. ${san}` : `${(ply + 1) / 2}… ${san}`;

export function MoveList({
  line,
  next,
  onBack,
  onToStart,
  onJump,
  onPlay,
}: Props) {
  const rows: { number: number; white?: string; black?: string }[] = [];
  line.forEach((san, ply) => {
    if (ply % 2 === 0) rows.push({ number: ply / 2 + 1, white: san });
    else rows[rows.length - 1].black = san;
  });

  const atStart = line.length === 0;
  const moveButton = (san: string | undefined, ply: number) =>
    san === undefined ? (
      <span />
    ) : (
      <button
        type="button"
        className="move-list-move"
        aria-current={ply === line.length - 1 ? 'true' : undefined}
        onClick={() => onJump(ply + 1)}
      >
        {san}
      </button>
    );

  return (
    <div className="move-list">
      <div className="move-list-controls">
        <button
          type="button"
          className="move-list-control"
          onClick={onToStart}
          disabled={atStart}
          aria-label="To start"
          title="To start (Home)"
        >
          ⏮
        </button>
        <button
          type="button"
          className="move-list-control"
          onClick={onBack}
          disabled={atStart}
          aria-label="Back"
          title="Back (←)"
        >
          ◀
        </button>
      </div>

      {atStart ? (
        <p className="move-list-start">Starting position</p>
      ) : (
        <ol className="move-list-line" aria-label="Current line">
          {rows.map((row, index) => (
            <li key={row.number} className="move-list-row">
              <span className="move-list-number">{row.number}.</span>
              {moveButton(row.white, index * 2)}
              {moveButton(row.black, index * 2 + 1)}
            </li>
          ))}
        </ol>
      )}

      {next.length > 0 && (
        <div className="move-list-next">
          <h2 className="move-list-next-title">In the tree from here</h2>
          <div className="move-list-next-moves">
            {next.map((san) => (
              <button
                key={san}
                type="button"
                className="move-list-chip"
                onClick={() => onPlay(san)}
              >
                {label(line.length, san)}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
