import { useId } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SIGN_IN_ROUTE_PATH } from '../(auth)/sign-in/router.constants';
import {
  SIGNED_OUT_DONE,
  SIGNED_OUT_PARAM,
  SIGNED_OUT_PENDING,
} from '../../shared/signOut/signOut.constants';
import { useUser } from '../../shared/useUser/useUser';
import { supabase } from '../../supabase';
import { DELETE_ACCOUNT_ROUTE_PATH } from './delete/router.constants';
import { ACCOUNT_EMAIL_ROUTE_PATH } from './email/router.constants';
import { CHANGE_PASSWORD_ROUTE_PATH } from './password/router.constants';
import { ProfileSettings } from './elements/ProfileSettings/ProfileSettings';
import './page.css';

export function Account() {
  const navigate = useNavigate();
  const user = useUser();
  const emailId = useId();

  async function signOut() {
    const leaveWith = (outcome: string) =>
      navigate(`${SIGN_IN_ROUTE_PATH}?${SIGNED_OUT_PARAM}=${outcome}`, {
        replace: true,
      });

    // Leaving first, while this page still owns the route: once the session
    // goes, ProtectedLayout redirects to its own sign-in URL and would win.
    leaveWith(SIGNED_OUT_PENDING);
    await supabase.auth.signOut({ scope: 'local' });
    leaveWith(SIGNED_OUT_DONE);
  }

  return (
    <section className="account-card">
      <h1 className="account-heading">Account</h1>

      <h2 className="account-section-heading">Preferences</h2>
      <div className="account-group">
        <ProfileSettings />
      </div>

      <h2 className="account-section-heading">Account details</h2>
      <div className="account-group">
        <Link
          to={ACCOUNT_EMAIL_ROUTE_PATH}
          className="account-row"
          aria-label="Change email"
          aria-describedby={emailId}
        >
          <span>Email</span>
          <span id={emailId} className="account-row-value">
            {user?.email}
          </span>
          <span className="account-row-chevron" aria-hidden>
            ›
          </span>
        </Link>
        <Link
          to={CHANGE_PASSWORD_ROUTE_PATH}
          className="account-row"
          aria-label="Change password"
        >
          <span>Password</span>
          <span className="account-row-value" aria-hidden>
            ••••••••
          </span>
          <span className="account-row-chevron" aria-hidden>
            ›
          </span>
        </Link>
      </div>

      <div className="account-group account-group-end">
        <button type="button" className="account-row" onClick={signOut}>
          Sign out
        </button>
        <Link
          to={DELETE_ACCOUNT_ROUTE_PATH}
          className="account-row account-row-danger"
        >
          Delete account
        </Link>
      </div>
    </section>
  );
}
