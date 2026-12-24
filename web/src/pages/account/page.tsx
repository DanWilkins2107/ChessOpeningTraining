import { AccountActions } from './elements/AccountActions/AccountActions';
import { AccountDetails } from './elements/AccountDetails/AccountDetails';
import { AccountSection } from './elements/AccountSection/AccountSection';
import { ProfileSettings } from './elements/ProfileSettings/ProfileSettings';
import './page.css';

export function Account() {
  return (
    <section className="account-card">
      <h1 className="account-heading">Account</h1>
      <AccountSection heading="Preferences">
        <ProfileSettings />
      </AccountSection>
      <AccountSection heading="Account details">
        <AccountDetails />
      </AccountSection>
      <AccountSection>
        <AccountActions />
      </AccountSection>
    </section>
  );
}
