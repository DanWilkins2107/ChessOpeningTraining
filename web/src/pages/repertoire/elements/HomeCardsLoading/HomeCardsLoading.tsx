import { DAILY_TEST_CARD_HEADING } from '../DailyTestCard/DailyTestCard.constants';
import { HomeCardLoading } from '../HomeCardLoading/HomeCardLoading';
import { TRAIN_CARD_HEADING } from '../TrainCard/TrainCard.constants';

// Both cards show their headings while they load, so they come in together.
export function HomeCardsLoading() {
  return (
    <>
      <HomeCardLoading tone="accent" heading={TRAIN_CARD_HEADING} />
      <HomeCardLoading tone="ink" heading={DAILY_TEST_CARD_HEADING} />
    </>
  );
}
