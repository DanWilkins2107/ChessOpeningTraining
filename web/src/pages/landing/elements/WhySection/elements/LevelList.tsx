import { Link } from 'react-router-dom';
import { PIECES } from '../../../../../shared/pieces/pieces.constants';
import { RATING_LEVELS } from '../../../router.constants';

const PROBLEMS = [
  '“I’m losing by move ten.”',
  '“I keep falling for the same trap.”',
  '“I knew this line last week.”',
  '“I can’t keep all of it fresh.”',
];

export function LevelList() {
  return (
    <ul className="why-levels">
      {RATING_LEVELS.map(({ path, label, piece }, i) => (
        <li key={path}>
          <Link to={path}>
            <img src={PIECES[piece].image} alt="" />
            <span className="why-levels-problem">{PROBLEMS[i]}</span>
            <span className="why-levels-rating">{label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
