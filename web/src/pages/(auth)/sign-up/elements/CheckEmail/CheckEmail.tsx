import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../../shared/Button/Button';
import { ErrorMessage } from '../../../../../shared/ErrorMessage/ErrorMessage';
import { FormColumn } from '../../../../../shared/FormColumn/FormColumn';
import { PageCard } from '../../../../../shared/PageCard/PageCard';
import { SuccessMessage } from '../../../../../shared/SuccessMessage/SuccessMessage';
import { supabase } from '../../../../../supabase';
import './CheckEmail.css';

type CheckEmailProps = {
  email: string;
};

export function CheckEmail({ email }: CheckEmailProps) {
  const [pending, setPending] = useState(false);
  const [resent, setResent] = useState<boolean>();

  async function resend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
      options: { emailRedirectTo: window.location.origin },
    });
    setPending(false);
    setResent(!error);
  }

  return (
    <PageCard heading="Check your email">
      <p className="check-email-message">
        Follow the link we sent to {email} to finish signing up.
      </p>
      <FormColumn onSubmit={resend}>
        {resent === false && (
          <ErrorMessage>Couldn&apos;t resend, try again</ErrorMessage>
        )}
        {resent && <SuccessMessage>Sent again</SuccessMessage>}
        <Button disabled={pending}>Resend email</Button>
      </FormColumn>
    </PageCard>
  );
}
