import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../../shared/Button/Button';
import { Captcha } from '../../../../../shared/Captcha/Captcha';
import { ErrorMessage } from '../../../../../shared/ErrorMessage/ErrorMessage';
import { SuccessMessage } from '../../../../../shared/SuccessMessage/SuccessMessage';
import { supabase } from '../../../../../supabase';
import './CheckEmail.css';

type CheckEmailProps = {
  email: string;
};

export function CheckEmail({ email }: CheckEmailProps) {
  const [pending, setPending] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string>();
  const [attempt, setAttempt] = useState(0);
  const [resent, setResent] = useState<boolean>();

  async function resend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
      options: { captchaToken, emailRedirectTo: window.location.origin },
    });
    setPending(false);
    setAttempt((n) => n + 1);
    setResent(!error);
  }

  return (
    <section className="check-email-card">
      <h1 className="check-email-heading">Check your email</h1>
      <p>Follow the link we sent to {email} to finish signing up.</p>
      <form className="check-email-form" onSubmit={resend}>
        {resent === false && (
          <ErrorMessage>Couldn&apos;t resend, try again</ErrorMessage>
        )}
        {resent && <SuccessMessage>Sent again</SuccessMessage>}
        <Captcha key={attempt} onToken={setCaptchaToken} />
        <Button disabled={pending || !captchaToken}>Resend email</Button>
      </form>
    </section>
  );
}
