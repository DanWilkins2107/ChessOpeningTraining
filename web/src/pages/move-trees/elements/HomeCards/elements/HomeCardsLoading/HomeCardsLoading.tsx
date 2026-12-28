import { DAILY_TEST_CARD_HEADING } from '../../../../../../shared/DailyTestCard/DailyTestCard.constants';
import { HomeCardLoading } from './elements/HomeCardLoading/HomeCardLoading';
import { TRAIN_CARD_HEADING } from '../../shared/TrainCard/TrainCard.constants';

export function HomeCardsLoading() {
  return (
    <>
      <HomeCardLoading tone="accent" heading={TRAIN_CARD_HEADING} />
      <HomeCardLoading tone="ink" heading={DAILY_TEST_CARD_HEADING} />
    </>
  );
}
