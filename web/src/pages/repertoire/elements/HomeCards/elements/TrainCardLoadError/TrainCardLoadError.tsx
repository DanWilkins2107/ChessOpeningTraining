import { HomeCardError } from '../../shared/HomeCardError/HomeCardError';
import { TRAIN_CARD_HEADING } from '../../shared/TrainCard/TrainCard.constants';

export function TrainCardLoadError() {
  return (
    <HomeCardError
      tone="accent"
      heading={TRAIN_CARD_HEADING}
      message="Couldn't load your training progress"
    />
  );
}
