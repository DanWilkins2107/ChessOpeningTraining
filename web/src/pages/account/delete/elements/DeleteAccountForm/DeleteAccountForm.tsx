import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { SIGN_IN_ROUTE_PATH } from '../../../../(auth)/sign-in/router.constants';
import { Button } from '../../../../../shared/Button/Button';
import { Captcha } from '../../../../../shared/Captcha/Captcha';
import { ErrorMessage } from '../../../../../shared/ErrorMessage/ErrorMessage';
import {
  SIGNED_OUT_ACCOUNT_DELETED,
  SIGNED_OUT_PARAM,
} from '../../../../../shared/signOut/signOut.constants';
import { TextInput } from '../../../../../shared/TextInput/TextInput';
import { supabase } from '../../../../../supabase';
import { deleteAccountErrorMessage } from './elements/deleteAccountErrorMessage/deleteAccountErrorMessage';
import './DeleteAccountForm.css';

export function DeleteAccountForm() {
  const navigate = useNavigate();
  const [pending, setPending] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string>();
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState<string>();
  const [password, setPassword] = useState('');

  function fail(error: { code?: string }) {
    setPending(false);
    setAttempt((n) => n + 1);
    setError(deleteAccountErrorMessage(error));
  }

  async function deleteAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    const { data } = await supabase.auth.getSession();
    // Signing in again stamps the session with a fresh password entry, which
    // delete_own_account requires.
    const confirmed = await supabase.auth.signInWithPassword({
      email: data.session!.user.email!,
      password,
      options: { captchaToken },
    });
    if (confirmed.error) return fail(confirmed.error);
    const deleted = await supabase.rpc('delete_own_account');
    if (deleted.error) return fail(deleted.error);

    // Leaving first, as Sign out does, so ProtectedLayout's redirect can't win.
    await navigate(
      `${SIGN_IN_ROUTE_PATH}?${SIGNED_OUT_PARAM}=${SIGNED_OUT_ACCOUNT_DELETED}`,
      { replace: true },
    );
    // The account's sessions went with it, so no scope is needed, unlike Sign out.
    await supabase.auth.signOut();
  }

  return (
    <form className="delete-account-form" onSubmit={deleteAccount}>
      <p>This permanently deletes your account and all your folders.</p>
      <TextInput
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        onChange={setPassword}
      />
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <Captcha key={attempt} onToken={setCaptchaToken} />
      <Button variant="danger" disabled={pending || !captchaToken || !password}>
        Delete account
      </Button>
    </form>
  );
}
