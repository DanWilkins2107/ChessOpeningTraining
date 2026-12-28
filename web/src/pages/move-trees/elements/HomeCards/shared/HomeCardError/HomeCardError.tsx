import {
  HomeCardFrame,
  type HomeCardFrameProps,
} from '../../../../../../shared/HomeCardFrame/HomeCardFrame';
import { WarningIcon } from './elements/WarningIcon/WarningIcon';
import './HomeCardError.css';

type HomeCardErrorProps = {
  tone: HomeCardFrameProps['tone'];
  heading: string;
  message: string;
};

export function HomeCardError({ tone, heading, message }: HomeCardErrorProps) {
  return (
    <HomeCardFrame
      tone={tone}
      heading={heading}
      watermark={<WarningIcon className="home-card-error-watermark" />}
    >
      <p className="home-card-error-message" role="alert">
        <WarningIcon className="home-card-error-icon" />
        {message}
      </p>
    </HomeCardFrame>
  );
}
