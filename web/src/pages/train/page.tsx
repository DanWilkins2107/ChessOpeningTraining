import { HomeCard } from '../../shared/HomeCard/HomeCard';
import knight from '../../shared/pieces/bN.svg';
import { TRAIN_CHOOSE_ROUTE_PATH } from '../train-choose/router.constants';
import { TRAIN_SESSION_ROUTE_PATH } from '../train-session/router.constants';
import { DailyTestPanel } from './elements/DailyTestPanel/DailyTestPanel';
import {
  STUB_DAILY_TEST,
  STUB_MOVES_TODAY,
} from './elements/stubProgress/stubProgress.constants';
import './page.css';

export function Training() {
  return (
    <div className="training">
      <h1 className="training-heading">Training</h1>
      <DailyTestPanel test={STUB_DAILY_TEST} />
      <HomeCard
        tone="accent"
        piece={knight}
        heading="Train"
        stats={[`${STUB_MOVES_TODAY} moves trained today`]}
        action={{ to: TRAIN_CHOOSE_ROUTE_PATH, label: 'Choose what to train' }}
        secondaryAction={{
          to: TRAIN_SESSION_ROUTE_PATH,
          label: 'Train everything',
        }}
      />
    </div>
  );
}
