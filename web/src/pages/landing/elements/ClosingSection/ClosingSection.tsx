import { Link } from 'react-router-dom';
import { PIECES } from '../../../../shared/pieces/pieces.constants';
import { SIGN_UP_ROUTE_PATH } from '../../../(auth)/sign-up/router.constants';
import { useInView } from '../../shared/useInView/useInView';
import { BACK_RANK, STAGGER_MS } from './ClosingSection.constants';
import './ClosingSection.css';

export function ClosingSection() {
  const { ref, seen } = useInView<HTMLElement>();

  return (
    <section ref={ref} className="closing-section" data-seen={seen}>
      <h2>Start your chess learning journey today</h2>
      <Link to={SIGN_UP_ROUTE_PATH} className="closing-section-link">
        Get Started
      </Link>
      <div className="closing-section-pieces">
        {BACK_RANK.map((piece, i) => (
          <img
            key={i}
            src={PIECES[piece].image}
            alt=""
            style={{ animationDelay: `${i * STAGGER_MS}ms` }}
          />
        ))}
      </div>
    </section>
  );
}
