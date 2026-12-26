import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { SIGN_IN_ROUTE_PATH } from '../sign-in/router.constants';
import { useUser } from '../../../shared/useUser/useUser';
import { CheckEmail } from './elements/CheckEmail/CheckEmail';
import { SignUpForm } from './elements/SignUpForm/SignUpForm';
import { PageCard } from '../../../shared/PageCard/PageCard';
import './page.css';

export function SignUp() {
  const user = useUser();
  const [signedUpEmail, setSignedUpEmail] = useState<string>();

  if (user) return <Navigate to="/" replace />;
  if (signedUpEmail) return <CheckEmail email={signedUpEmail} />;

  return (
    <PageCard heading="Sign up">
      <SignUpForm onSignedUp={setSignedUpEmail} />
      <p className="sign-up-switch">
        Have an account? <Link to={SIGN_IN_ROUTE_PATH}>Sign in</Link>
      </p>
    </PageCard>
  );
}
