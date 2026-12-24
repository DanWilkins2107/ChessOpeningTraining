import { ACCOUNT_EMAIL_ROUTE_PATH } from '../../email/router.constants';
import { CHANGE_PASSWORD_ROUTE_PATH } from '../../password/router.constants';
import { AccountLinkRow } from './elements/AccountLinkRow/AccountLinkRow';

type AccountDetailsProps = { email: string | undefined };

export function AccountDetails({ email }: AccountDetailsProps) {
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
