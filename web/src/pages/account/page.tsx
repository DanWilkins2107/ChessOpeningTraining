import { AccountActions } from './elements/AccountActions/AccountActions';
import { AccountDetails } from './elements/AccountDetails/AccountDetails';
import { AccountFeedback } from './elements/AccountFeedback/AccountFeedback';
import { AccountSection } from './elements/AccountSection/AccountSection';
import { ProfileSettings } from './elements/ProfileSettings/ProfileSettings';
import { PageCard } from '../../shared/PageCard/PageCard';

export function Account() {
  return (
    <PageCard heading="Account" wide>
      <AccountSection heading="Preferences">
        <ProfileSettings />
      </AccountSection>
      <AccountSection heading="Account details">
        <AccountDetails />
      </AccountSection>
      <AccountSection heading="Feedback">
        <AccountFeedback />
      </AccountSection>
      <AccountSection>
        <AccountActions />
      </AccountSection>
    </PageCard>
  );
}
