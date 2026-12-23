import { HomeCardError } from '../HomeCardError/HomeCardError';
import { TRAIN_CARD_HEADING } from '../TrainCard/TrainCard.constants';

export function TrainCardLoadError() {
  return (
    <HomeCardError
      tone="accent"
      heading={TRAIN_CARD_HEADING}
      message="Couldn't load your training progress"
    />
  );
}
