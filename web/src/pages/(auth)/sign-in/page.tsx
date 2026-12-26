import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { FORGOT_PASSWORD_ROUTE_PATH } from '../forgot-password/router.constants';
import { SIGN_UP_ROUTE_PATH } from '../sign-up/router.constants';
import { Button } from '../../../shared/Button/Button';
import { ErrorMessage } from '../../../shared/ErrorMessage/ErrorMessage';
import { FormColumn } from '../../../shared/FormColumn/FormColumn';
import { PageCard } from '../../../shared/PageCard/PageCard';
import { PageCardLink } from '../../../shared/PageCardLink/PageCardLink';
import { useUser } from '../../../shared/useUser/useUser';
import { SuccessMessage } from '../../../shared/SuccessMessage/SuccessMessage';
import { TextInput } from '../../../shared/TextInput/TextInput';
import { supabase } from '../../../supabase';
import { safeReturnPath } from './elements/safeReturnPath/safeReturnPath';
import { signInErrorMessage } from './elements/signInErrorMessage/signInErrorMessage';
import { signOutNotice } from './elements/signOutNotice/signOutNotice';
import { withoutSignOutNotice } from './elements/withoutSignOutNotice/withoutSignOutNotice';
import './page.css';

const sendsUserOn = (
  user: ReturnType<typeof useUser>,
  notice: string | undefined,
) => Boolean(user) && notice === undefined;

const cannotSubmit = (pending: boolean, fieldsValid: boolean | undefined) =>
  pending || !fieldsValid;

export function SignIn() {
  const user = useUser();
  const [searchParams, setSearchParams] = useSearchParams();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string>();
  const [fieldsValid, setFieldsValid] = useState<boolean>();

  const notice = signOutNotice(searchParams);

  if (sendsUserOn(user, notice)) {
    return <Navigate to={safeReturnPath(searchParams.get('next'))} replace />;
  }

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSearchParams(withoutSignOutNotice, { replace: true });
    setPending(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: String(form.get('email')),
      password: String(form.get('password')),
    });
    setPending(false);
    if (error) setError(signInErrorMessage(error));
  }

  return (
    <PageCard heading="Sign in">
      <FormColumn
        onSubmit={signIn}
        onChange={(event) =>
          setFieldsValid(event.currentTarget.checkValidity())
        }
      >
        {/* Inside the form so the column's gap spaces it like the error. */}
        {notice && <SuccessMessage>{notice}</SuccessMessage>}
        <TextInput
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
        />
        <TextInput
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
        />
        {error && <ErrorMessage>{error}</ErrorMessage>}
        <Button disabled={cannotSubmit(pending, fieldsValid)}>Sign in</Button>
      </FormColumn>
      <PageCardLink to={FORGOT_PASSWORD_ROUTE_PATH}>
        Forgot password?
      </PageCardLink>
      <p className="sign-in-switch">
        No account? <Link to={SIGN_UP_ROUTE_PATH}>Sign up</Link>
      </p>
    </PageCard>
  );
}
