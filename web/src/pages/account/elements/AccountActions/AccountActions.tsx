import { Link, useNavigate } from 'react-router-dom';
import { SIGN_IN_ROUTE_PATH } from '../../../(auth)/sign-in/router.constants';
import {
  SIGNED_OUT_DONE,
  SIGNED_OUT_PARAM,
  SIGNED_OUT_PENDING,
} from '../../../../shared/signOut/signOut.constants';
import { supabase } from '../../../../supabase';
import { DELETE_ACCOUNT_ROUTE_PATH } from '../../delete/router.constants';
import { AccountRow } from '../../shared/AccountRow/AccountRow';

export function AccountActions() {
  const navigate = useNavigate();

  async function signOut() {
    const leaveWith = (outcome: string) =>
      navigate(`${SIGN_IN_ROUTE_PATH}?${SIGNED_OUT_PARAM}=${outcome}`, {
        replace: true,
      });

    leaveWith(SIGNED_OUT_PENDING);
    await supabase.auth.signOut({ scope: 'local' });
    leaveWith(SIGNED_OUT_DONE);
  }

  return (
    <>
      <AccountRow>
        <button type="button" onClick={signOut}>
          Sign out
        </button>
      </AccountRow>
      <AccountRow danger>
        <Link to={DELETE_ACCOUNT_ROUTE_PATH}>Delete account</Link>
      </AccountRow>
    </>
  );
}
