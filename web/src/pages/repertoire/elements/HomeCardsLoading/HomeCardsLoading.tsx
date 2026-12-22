import './HomeCardsLoading.css';

// One placeholder per home card, so the cards come in together.
export function HomeCardsLoading() {
  return (
    <>
      <div
        role="status"
        aria-label="Loading your cards"
        className="home-cards-loading"
      />
      <div aria-hidden="true" className="home-cards-loading" />
    </>
  );
}
