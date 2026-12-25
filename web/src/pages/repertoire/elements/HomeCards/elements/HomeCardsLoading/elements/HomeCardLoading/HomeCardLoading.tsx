import { Skeleton } from '../../../../../../../../shared/Skeleton/Skeleton';
import {
  HomeCardFrame,
  type HomeCardFrameProps,
} from '../../../../../../../../shared/HomeCardFrame/HomeCardFrame';
import './HomeCardLoading.css';

type HomeCardLoadingProps = {
  tone: HomeCardFrameProps['tone'];
  heading: string;
};

// The card with its heading and a bar where its progress line will be.
export function HomeCardLoading({ tone, heading }: HomeCardLoadingProps) {
  return (
    <HomeCardFrame tone={tone} heading={heading}>
      <div
        role="status"
        aria-label={`Loading ${heading}`}
        className="home-card-loading"
      >
        <Skeleton tone="onColour" className="home-card-loading-line" />
      </div>
    </HomeCardFrame>
  );
}
