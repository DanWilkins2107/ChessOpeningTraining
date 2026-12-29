import '../../../../../train-session/elements/TrainingExercises/elements/ExerciseSession/elements/ExercisePrompt/elements/FoundMoves/FoundMoves.css';
import './FoundMoves.css';

type FoundMovesProps = { found: string[]; left: number };

// Unlike Training's, every move looks the same, so it isn't a tally of right and wrong.
export function FoundMoves({ found, left }: FoundMovesProps) {
  return (
    <ul className="found-moves" aria-label="Moves in this split">
      {found.map((san) => (
        <li key={san} className="found-move" data-state="found">
          {san}
        </li>
      ))}
      {Array.from({ length: left }, (_, i) => (
        <li key={i} className="found-move" data-state="left">
          ?
        </li>
      ))}
    </ul>
  );
}
