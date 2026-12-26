import { useState } from 'react';
import type { FormEvent } from 'react';
import { SET_NEW_PASSWORD_ROUTE_PATH } from '../set-new-password/router.constants';
import { SIGN_IN_ROUTE_PATH } from '../sign-in/router.constants';
import { Button } from '../../../shared/Button/Button';
import { Captcha } from '../../../shared/Captcha/Captcha';
import { ErrorMessage } from '../../../shared/ErrorMessage/ErrorMessage';
import { FormColumn } from '../../../shared/FormColumn/FormColumn';
import { PageCard } from '../../../shared/PageCard/PageCard';
import { PageCardLink } from '../../../shared/PageCardLink/PageCardLink';
import { TextInput } from '../../../shared/TextInput/TextInput';
import { supabase } from '../../../supabase';
import { resetOutcome } from './elements/resetOutcome/resetOutcome';
import type { ResetOutcome } from './elements/resetOutcome/resetOutcome';

export function ForgotPassword() {
  const [pending, setPending] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string>();
  const [outcome, setOutcome] = useState<ResetOutcome>();

  async function sendResetEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    const { error } = await supabase.auth.resetPasswordForEmail(
      String(form.get('email')),
      {
        captchaToken,
        redirectTo: `${window.location.origin}${SET_NEW_PASSWORD_ROUTE_PATH}`,
      },
    );
    setPending(false);
    setCaptchaToken(undefined);
    setOutcome(resetOutcome(error));
  }

  return (
    <PageCard heading="Forgot password">
      {outcome === 'sent' ? (
        <p>If an account exists for that email, we've sent a reset link</p>
      ) : (
        <FormColumn onSubmit={sendResetEmail}>
          <TextInput
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
          />
          {outcome === 'failed' && (
            <ErrorMessage>Couldn't send reset email, try again</ErrorMessage>
          )}
          <Captcha token={captchaToken} onToken={setCaptchaToken} />
          <Button disabled={pending || !captchaToken}>Send reset link</Button>
        </FormColumn>
      )}
      <PageCardLink to={SIGN_IN_ROUTE_PATH}>Back to sign in</PageCardLink>
    </PageCard>
  );
}
