import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { FORGOT_PASSWORD_ROUTE_PATH } from '../forgot-password/router.constants';
import { SIGN_UP_ROUTE_PATH } from '../sign-up/router.constants';
import { PageCard } from '../../../shared/PageCard/PageCard';
import { PageCardLink } from '../../../shared/PageCardLink/PageCardLink';
import { pickedMoveTree } from '../../../shared/pickedMoveTree/pickedMoveTree';
import { withPickedMoveTree } from '../../../shared/withPickedMoveTree/withPickedMoveTree';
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
  const pickedTree = pickedMoveTree(searchParams);

  if (sendsUserOn(user, notice)) {
    return <Navigate to={safeReturnPath(searchParams.get('next'))} replace />;
  }

  return (
    <PageCard heading="Sign in">
      <SignInForm notice={notice} />
      <PageCardLink to={FORGOT_PASSWORD_ROUTE_PATH}>
        Forgot password?
      </PageCardLink>
      <p className="sign-in-switch">
        No account?{' '}
        <Link to={withPickedMoveTree(SIGN_UP_ROUTE_PATH, pickedTree)}>
          Sign up
        </Link>
      </p>
    </PageCard>
  );
}
