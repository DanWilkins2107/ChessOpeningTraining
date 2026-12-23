import { Skeleton } from '../../../../shared/Skeleton/Skeleton';
import './HomeCardsLoading.css';

// One placeholder per home card, so the cards come in together.
export function HomeCardsLoading() {
  return (
    <>
      <Skeleton label="Loading your cards" className="home-cards-loading" />
      <Skeleton className="home-cards-loading" />
    </>
  );
}
