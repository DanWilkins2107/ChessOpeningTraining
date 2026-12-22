import { HomeCardError } from '../HomeCardError/HomeCardError';

export function TrainCardLoadError() {
  return (
    <HomeCardError
      tone="accent"
      heading="Train"
      message="Couldn't load your training progress"
    />
  );
}
