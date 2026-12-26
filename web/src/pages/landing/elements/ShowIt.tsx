import { Link } from 'react-router-dom';
import { LineFeedback } from '../../../shared/LineFeedback/LineFeedback';
import { PlayProgress } from '../../../shared/PlayProgress/PlayProgress';
import { Side } from '../../../shared/Side/Side';
import { SIGN_UP_ROUTE_PATH } from '../../(auth)/sign-up/router.constants';
import { AutoBoard } from '../shared/AutoBoard';
import { MiniBoard } from '../shared/MiniBoard';

const ITALIAN = 'e4 e5 Nf3 Nc6 Bc4 Bc5'.split(' ');

export function ShowIt() {
  return (
    <div className="show-it">
      <section className="show-it-hero">
        <div>
          <h1 className="landing-title">Know your openings by heart</h1>
          <p className="landing-lead">
            Write down the moves you want to play. Then play them from memory
            until they stick.
          </p>
          <Link to={SIGN_UP_ROUTE_PATH} className="landing-cta">
            Sign up
          </Link>
        </div>
        <AutoBoard />
      </section>

      <section className="show-it-row">
        <div>
          <h2>Build your repertoire</h2>
          <p>
            Each opening is a tree of moves. Add your reply to everything they
            might play, with the engine and the opening book beside you.
          </p>
        </div>
        <div className="show-it-sample">
          <p className="show-it-tree-name">Italian Game</p>
          <ul className="show-it-tree">
            <li>
              1.e4 e5 2.Nf3 Nc6 3.Bc4
              <ul>
                <li>3…Bc5 4.c3 Nf6 5.d3</li>
                <li>3…Nf6 4.d3 Be7 5.O-O</li>
                <li>3…d6 4.d4 exd4 5.Nxd4</li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <section className="show-it-row show-it-row-flip">
        <div>
          <h2>Train the moves you forget</h2>
          <p>
            We play your opponent, you find your move. The ones you get wrong
            come back more often.
          </p>
        </div>
        <div className="show-it-sample show-it-train">
          <MiniBoard moves={ITALIAN} side={Side.White} />
          <div>
            <LineFeedback tone="right" text="Bc4 is correct" />
            <LineFeedback tone="idle" text="They play Bc5. Your move." />
          </div>
        </div>
      </section>

      <section className="show-it-row">
        <div>
          <h2>Take a short test each day</h2>
          <p>Ten lines from across your repertoire, new every day.</p>
        </div>
        <div className="show-it-progress">
          <PlayProgress
            tone="ink"
            heading="Daily Test"
            count="6 of 10 lines done"
            bar={{ label: 'Lines done', done: 6, total: 10 }}
          />
        </div>
      </section>

      <section className="show-it-end">
        <h2>Start with one opening</h2>
        <Link to={SIGN_UP_ROUTE_PATH} className="landing-cta">
          Sign up
        </Link>
      </section>
    </div>
  );
}
