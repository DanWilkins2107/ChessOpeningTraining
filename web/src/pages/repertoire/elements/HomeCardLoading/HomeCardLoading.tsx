import {
  HomeCardFrame,
  type HomeCardTone,
} from '../HomeCardFrame/HomeCardFrame';
import './HomeCardLoading.css';

type HomeCardLoadingProps = {
  tone: HomeCardTone;
  heading: string;
};

// The card with its heading and a bar where its progress line will be.
export function HomeCardLoading({ tone, heading }: HomeCardLoadingProps) {
  return (
    <HomeCardFrame tone={tone} heading={heading} isStatic>
      <span
        role="status"
        aria-label="Loading"
        className="home-card-loading-line"
      />
    </HomeCardFrame>
  );
}
