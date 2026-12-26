import { useState } from 'react';
import type { FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '../../../../../shared/Button/Button';
import { Captcha } from '../../../../../shared/Captcha/Captcha';
import { ErrorMessage } from '../../../../../shared/ErrorMessage/ErrorMessage';
import { FormColumn } from '../../../../../shared/FormColumn/FormColumn';
import { SuccessMessage } from '../../../../../shared/SuccessMessage/SuccessMessage';
import { TextInput } from '../../../../../shared/TextInput/TextInput';
import { supabase } from '../../../../../supabase';
import { signInErrorMessage } from './elements/signInErrorMessage/signInErrorMessage';
import { withoutSignOutNotice } from './elements/withoutSignOutNotice/withoutSignOutNotice';

type SignInFormProps = {
  notice: string | undefined;
};

export function SignInForm({ notice }: SignInFormProps) {
  const [, setSearchParams] = useSearchParams();
  const [pending, setPending] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string>();
  const [error, setError] = useState<string>();
  const [fieldsValid, setFieldsValid] = useState<boolean>();

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSearchParams(withoutSignOutNotice, { replace: true });
    setPending(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: String(form.get('email')),
      password: String(form.get('password')),
      options: { captchaToken },
    });
    setPending(false);
    setCaptchaToken(undefined);
    if (error) setError(signInErrorMessage(error));
  }

  return (
    <FormColumn
      onSubmit={signIn}
      onChange={(event) => setFieldsValid(event.currentTarget.checkValidity())}
    >
      {/* Inside the form so the column's gap spaces it like the error. */}
      {notice && <SuccessMessage>{notice}</SuccessMessage>}
      <TextInput label="Email" name="email" type="email" autoComplete="email" />
      <TextInput
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
      />
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <Captcha token={captchaToken} onToken={setCaptchaToken} />
      <Button disabled={pending || !fieldsValid || !captchaToken}>
        Sign in
      </Button>
    </FormColumn>
  );
}
