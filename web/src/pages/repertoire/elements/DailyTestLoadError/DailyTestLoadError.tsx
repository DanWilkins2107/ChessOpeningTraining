import { HomeCardError } from '../HomeCardError/HomeCardError';

export function DailyTestLoadError() {
  return (
    <HomeCardError
      tone="ink"
      heading="Daily test"
      message="Couldn't load today's test"
    />
  );
}
