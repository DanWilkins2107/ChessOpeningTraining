import { Link, generatePath } from 'react-router-dom';
import { fakeLearned } from '../../../../../../shared/LearnedMeter/fakeLearned';
import { LearnedMeter } from '../../../../../../shared/LearnedMeter/LearnedMeter';
import { MoveTreeName } from '../../../../../../shared/MoveTreeName/MoveTreeName';
import { useRepertoire } from '../../../../../../shared/useRepertoire/useRepertoire';
import { MOVE_TREE_ROUTE_PATH } from '../../../../../MoveTree/router.constants';
import './LearnedPanel.css';

// Least learned first; move trees with no moves go last.
const order = (name: string) => fakeLearned(name) ?? 101;

export function LearnedPanel() {
  const { move_trees } = useRepertoire();
  const sorted = [...move_trees].sort((a, b) => order(a.name) - order(b.name));
  return (
    <section className="learned-panel">
      <h2 className="learned-panel-heading">
        Your move trees{' '}
        <span className="learned-panel-note">Least learned first</span>
      </h2>
      <ul className="learned-panel-list">
        {sorted.map(({ id, name, side }) => (
          <li key={id}>
            <Link
              className="learned-panel-row"
              to={generatePath(MOVE_TREE_ROUTE_PATH, { moveTreeId: id })}
            >
              <MoveTreeName name={name} side={side} />
              <LearnedMeter name={name} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
