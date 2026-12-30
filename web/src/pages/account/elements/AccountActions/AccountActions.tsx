import { DELETE_ACCOUNT_ROUTE_PATH } from '../../delete/router.constants';
import { AccountRow } from '../../shared/AccountRow/AccountRow';
import { SignOutButton } from './elements/SignOutButton/SignOutButton';

export function AccountActions() {
  return (
    <>
      <SignOutButton />
      <AccountRow to={DELETE_ACCOUNT_ROUTE_PATH} danger>
        Delete account
      </AccountRow>
    </>
  );
}
