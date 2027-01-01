import { HomeCardFrame } from '../../../../../../shared/HomeCardFrame/HomeCardFrame';
import { WarningIcon } from './elements/WarningIcon/WarningIcon';
import './HomeStatusLoadError.css';

export function HomeStatusLoadError() {
  return (
    <HomeCardFrame
      tone="ink"
      heading="Today's progress"
      watermark={<WarningIcon className="home-status-error-watermark" />}
    >
      <p className="home-status-error-message" role="alert">
        <WarningIcon className="home-status-error-icon" />
        Couldn't load today's progress
      </p>
    </HomeCardFrame>
  );
}
