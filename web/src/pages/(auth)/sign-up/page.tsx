import { useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { SIGN_IN_ROUTE_PATH } from '../sign-in/router.constants';
import { useUser } from '../../../shared/useUser/useUser';
import { CheckEmail } from './elements/CheckEmail/CheckEmail';
import { SignUpForm } from './elements/SignUpForm/SignUpForm';
import { PageCard } from '../../../shared/PageCard/PageCard';
import { pickedMoveTree } from '../../../shared/pickedMoveTree/pickedMoveTree';
import { withPickedMoveTree } from '../../../shared/withPickedMoveTree/withPickedMoveTree';
import './page.css';

export function SignUp() {
  const user = useUser();
  const [searchParams] = useSearchParams();
  const pickedTree = pickedMoveTree(searchParams);
  const [signedUpEmail, setSignedUpEmail] = useState<string>();

  if (user) return <Navigate to="/" replace />;
  if (signedUpEmail) return <CheckEmail email={signedUpEmail} />;

  return (
    <PageCard heading="Sign up">
      <SignUpForm pickedTree={pickedTree} onSignedUp={setSignedUpEmail} />
      <p className="sign-up-switch">
        Have an account?{' '}
        <Link to={withPickedMoveTree(SIGN_IN_ROUTE_PATH, pickedTree)}>
          Sign in
        </Link>
      </p>
    </PageCard>
  );
}
