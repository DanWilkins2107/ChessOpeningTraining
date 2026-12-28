import { DAILY_TEST_CARD_HEADING } from '../../../../../../shared/DailyTestCard/DailyTestCard.constants';
import { HomeCardError } from '../../shared/HomeCardError/HomeCardError';

export function DailyTestLoadError() {
  return (
    <HomeCardError
      tone="ink"
      heading={DAILY_TEST_CARD_HEADING}
      message="Couldn't load today's test"
    />
  );
}
