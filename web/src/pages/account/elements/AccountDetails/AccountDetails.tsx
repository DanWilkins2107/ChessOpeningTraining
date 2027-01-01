import { useUser } from '../../../../shared/useUser/useUser';
import { ACCOUNT_EMAIL_ROUTE_PATH } from '../../email/router.constants';
import { CHANGE_PASSWORD_ROUTE_PATH } from '../../password/router.constants';
import { AccountLinkRow } from '../../shared/AccountLinkRow/AccountLinkRow';

export function AccountDetails() {
  // Read here, not in the page: a page that re-renders as the user loads, while
  // the settings beside this are suspended, sends React's act into an endless loop.
  const email = useUser()?.email;

  return (
    <>
      <AccountLinkRow
        to={ACCOUNT_EMAIL_ROUTE_PATH}
        label="Email"
        action="Change email"
        value={email ?? ''}
      />
      <AccountLinkRow
        to={CHANGE_PASSWORD_ROUTE_PATH}
        label="Password"
        action="Change password"
      />
    </>
  );
}
