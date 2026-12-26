import { useSearchParams } from 'react-router-dom';
import { BuildFirst } from './BuildFirst';
import { PickOpenings } from './PickOpenings';
import { PlayFirst } from './PlayFirst';
import { ShowIt } from './ShowIt';
import { StraightIn } from './StraightIn';
import '../landing.css';

const DIRECTIONS = [
  { id: 'a', label: 'Landing page', Page: ShowIt },
  { id: 'b', label: 'Play first', Page: PlayFirst },
  { id: 'c', label: 'Pick openings', Page: PickOpenings },
  { id: 'd', label: 'Build first', Page: BuildFirst },
  { id: 'e', label: 'Straight in', Page: StraightIn },
];

// Prototype only: /?d=a to /?d=e picks a direction, &clean hides the switcher.
export function Directions() {
  const [params, setParams] = useSearchParams();
  const chosen =
    DIRECTIONS.find(({ id }) => id === params.get('d')) ?? DIRECTIONS[0];

  return (
    <>
      <chosen.Page key={chosen.id} />
      {!params.has('clean') && (
        <nav className="proto-switch" aria-label="Prototype directions">
          {DIRECTIONS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-label={`${id.toUpperCase()} ${label}`}
              aria-pressed={id === chosen.id}
              onClick={() => {
                setParams({ d: id });
                window.scrollTo(0, 0);
              }}
            >
              <b>{id.toUpperCase()}</b> <span>{label}</span>
            </button>
          ))}
        </nav>
      )}
    </>
  );
}
