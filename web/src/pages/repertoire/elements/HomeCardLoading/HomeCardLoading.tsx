import { Skeleton } from '../../../../shared/Skeleton/Skeleton';
import {
  HomeCardFrame,
  type HomeCardFrameProps,
} from '../HomeCardFrame/HomeCardFrame';
import './HomeCardLoading.css';

type HomeCardLoadingProps = {
  tone: HomeCardFrameProps['tone'];
  heading: string;
};

// The card with its heading and a bar where its progress line will be.
export function HomeCardLoading({ tone, heading }: HomeCardLoadingProps) {
  return (
    <HomeCardFrame tone={tone} heading={heading} isStatic>
      <div
        role="status"
        aria-label={`Loading ${heading}`}
        className="home-card-loading"
      >
        <Skeleton className="home-card-loading-line skeleton-on-colour" />
      </div>
    </HomeCardFrame>
  );
}
