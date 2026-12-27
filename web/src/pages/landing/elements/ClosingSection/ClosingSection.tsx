import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Board } from '../../../../elements/Board/Board';
import { linePosition } from '../../../../shared/linePosition/linePosition';
import { PIECES } from '../../../../shared/pieces/pieces.constants';
import { prefersReducedMotion } from '../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { Side } from '../../../../shared/Side/Side';
import { SIGN_UP_ROUTE_PATH } from '../../../(auth)/sign-up/router.constants';
import { useInView } from '../HowItWorks/useInView';
import './ClosingSection.css';

function GetStarted() {
  return (
    <Link to={SIGN_UP_ROUTE_PATH} className="closing-cta">
      Get Started
    </Link>
  );
}

const BACK_RANK = [...'RNBQKBNR'];

function BandClosing() {
  const { ref, seen } = useInView<HTMLElement>();
  return (
    <section ref={ref} className="closing-band" data-seen={seen}>
      <h2>Start with one opening</h2>
      <GetStarted />
      <div className="closing-rank" aria-hidden="true">
        {BACK_RANK.map((piece, at) => (
          <img
            key={at}
            src={PIECES[piece].image}
            alt=""
            style={{ animationDelay: `${at * 70}ms` }}
          />
        ))}
      </div>
    </section>
  );
}

function FirstMoveClosing() {
  const { ref, seen } = useInView<HTMLElement>();
  const [still] = useState(prefersReducedMotion);
  const [played, setPlayed] = useState(still);

  useEffect(() => {
    if (!seen || still) return;
    const timer = setTimeout(() => setPlayed(true), 900);
    return () => clearTimeout(timer);
  }, [seen, still]);

  const position = useMemo(() => linePosition(played ? ['e4'] : []), [played]);

  return (
    <section ref={ref} className="closing-move">
      <div>
        <h2>Make your first move</h2>
        <GetStarted />
      </div>
      <div inert>
        <Board
          position={position}
          orientation={Side.White}
          animatePieces
          showMoveHints={false}
        />
      </div>
    </section>
  );
}

const OPENINGS = [
  { name: 'Italian Game', side: Side.White, moves: 'e4 e5 Nf3 Nc6 Bc4' },
  { name: 'Queen’s Gambit', side: Side.White, moves: 'd4 d5 c4' },
  { name: 'Caro-Kann', side: Side.Black, moves: 'e4 c6 d4 d5' },
].map((opening) => ({
  ...opening,
  position: linePosition(opening.moves.split(' ')),
}));

function PickClosing() {
  return (
    <section className="closing-pick">
      <h2>Which opening will you start with?</h2>
      <div className="closing-openings">
        {OPENINGS.map(({ name, side, position }) => (
          <Link key={name} to={SIGN_UP_ROUTE_PATH} className="closing-opening">
            <div inert>
              <Board
                position={position}
                orientation={side}
                animatePieces={false}
                showMoveHints={false}
              />
            </div>
            {name}
          </Link>
        ))}
      </div>
      <GetStarted />
    </section>
  );
}

// Prototype only: `?end=` picks which version to look at.
export function ClosingSection() {
  const [params] = useSearchParams();
  const end = params.get('end');
  if (end === 'move') return <FirstMoveClosing />;
  if (end === 'pick') return <PickClosing />;
  return <BandClosing />;
}
