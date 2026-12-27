import './MoveMark.css';

const TICK = 'M4 8.5 7 11.5 12 5';
const CROSS = 'M5 5 11 11M11 5 5 11';

// The top right corner of the square, as White sees the board.
const cornerOf = (square: string) => ({
  left: `${('abcdefgh'.indexOf(square[0]) + 1) * 12.5}%`,
  top: `${(8 - Number(square[1])) * 12.5}%`,
});

type MoveMarkProps = { square: string; correct: boolean };

export function MoveMark({ square, correct }: MoveMarkProps) {
  return (
    <svg viewBox="0 0 16 16" className="move-mark" style={cornerOf(square)}>
      <path d={correct ? TICK : CROSS} />
    </svg>
  );
}
