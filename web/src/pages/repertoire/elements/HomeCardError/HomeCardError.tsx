import {
  HomeCardFrame,
  type HomeCardTone,
} from '../HomeCardFrame/HomeCardFrame';
import { WarningIcon } from '../WarningIcon/WarningIcon';
import './HomeCardError.css';

type HomeCardErrorProps = {
  tone: HomeCardTone;
  heading: string;
  message: string;
};

// The card in place, with one quiet line where its progress would be.
export function HomeCardError({ tone, heading, message }: HomeCardErrorProps) {
  return (
    <HomeCardFrame
      tone={tone}
      heading={heading}
      isStatic
      watermark={<WarningIcon className="home-card-watermark" />}
    >
      <p className="home-card-error-message" role="alert">
        <WarningIcon className="home-card-error-icon" />
        {message}
      </p>
    </HomeCardFrame>
  );
}
