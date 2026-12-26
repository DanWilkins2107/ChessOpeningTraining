import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { FORGOT_PASSWORD_ROUTE_PATH } from '../forgot-password/router.constants';
import { SIGN_UP_ROUTE_PATH } from '../sign-up/router.constants';
import { useUser } from '../../../shared/useUser/useUser';
import { safeReturnPath } from './elements/safeReturnPath/safeReturnPath';
import { SignInForm } from './elements/SignInForm/SignInForm';
import { signOutNotice } from './elements/signOutNotice/signOutNotice';
import './page.css';

const sendsUserOn = (
  user: ReturnType<typeof useUser>,
  notice: string | undefined,
) => Boolean(user) && notice === undefined;

export function SignIn() {
  const user = useUser();
  const [searchParams] = useSearchParams();
  const notice = signOutNotice(searchParams);

  if (sendsUserOn(user, notice)) {
    return <Navigate to={safeReturnPath(searchParams.get('next'))} replace />;
  }

  return (
    <section className="sign-in-card">
      <h1 className="sign-in-heading">Sign in</h1>
      <SignInForm notice={notice} />
      <Link to={FORGOT_PASSWORD_ROUTE_PATH} className="sign-in-link">
        Forgot password?
      </Link>
      <p className="sign-in-switch">
        No account? <Link to={SIGN_UP_ROUTE_PATH}>Sign up</Link>
      </p>
    </section>
  );
}
