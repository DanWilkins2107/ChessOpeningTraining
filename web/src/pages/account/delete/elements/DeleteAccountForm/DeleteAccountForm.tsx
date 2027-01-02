import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { SIGN_IN_ROUTE_PATH } from '../../../../(auth)/sign-in/router.constants';
import { Button } from '../../../../../shared/Button/Button';
import { Captcha } from '../../../../../shared/Captcha/Captcha';
import { ErrorMessage } from '../../../../../shared/ErrorMessage/ErrorMessage';
import { FormColumn } from '../../../../../shared/FormColumn/FormColumn';
import {
  SIGNED_OUT_ACCOUNT_DELETED,
  SIGNED_OUT_PARAM,
} from '../../../../../shared/signOut/signOut.constants';
import { TextInput } from '../../../../../shared/TextInput/TextInput';
import { supabase } from '../../../../../supabase';
import { deleteAccountErrorMessage } from './elements/deleteAccountErrorMessage/deleteAccountErrorMessage';

export function DeleteAccountForm() {
  const navigate = useNavigate();
  const [pending, setPending] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string>();
  const [error, setError] = useState<string>();
  const [password, setPassword] = useState('');

  function fail(error: { code?: string }) {
    setPending(false);
    setCaptchaToken(undefined);
    setError(deleteAccountErrorMessage(error));
  }

  async function deleteAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    const { data } = await supabase.auth.getSession();
    const confirmed = await supabase.auth.signInWithPassword({
      email: data.session!.user.email!,
      password,
      options: { captchaToken },
    });
    if (confirmed.error) return fail(confirmed.error);
    const deleted = await supabase.rpc('delete_own_account');
    if (deleted.error) return fail(deleted.error);

    await navigate(
      `${SIGN_IN_ROUTE_PATH}?${SIGNED_OUT_PARAM}=${SIGNED_OUT_ACCOUNT_DELETED}`,
      { replace: true, flushSync: true },
    );
    await supabase.auth.signOut();
  }

  return (
    <FormColumn onSubmit={deleteAccount}>
      <p>This permanently deletes your account and all your folders.</p>
      <TextInput
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        onChange={setPassword}
      />
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <Captcha token={captchaToken} onToken={setCaptchaToken} />
      <Button variant="danger" disabled={pending || !captchaToken || !password}>
        Delete account
      </Button>
    </FormColumn>
  );
}
