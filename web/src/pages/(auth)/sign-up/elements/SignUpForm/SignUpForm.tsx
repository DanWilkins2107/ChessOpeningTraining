import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../../shared/Button/Button';
import { Captcha } from '../../../../../shared/Captcha/Captcha';
import { ErrorMessage } from '../../../../../shared/ErrorMessage/ErrorMessage';
import { meetsEveryRule } from '../../../../../shared/meetsEveryRule/meetsEveryRule';
import { PasswordChecklist } from '../../../../../shared/PasswordChecklist/PasswordChecklist';
import { TextInput } from '../../../../../shared/TextInput/TextInput';
import { supabase } from '../../../../../supabase';
import { signUpErrorMessage } from './elements/signUpErrorMessage/signUpErrorMessage';
import './SignUpForm.css';

type SignUpFormProps = {
  onSignedUp: (email: string) => void;
};

export function SignUpForm({ onSignedUp }: SignUpFormProps) {
  const [pending, setPending] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string>();
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState<string>();
  const [password, setPassword] = useState('');
  const [fieldsValid, setFieldsValid] = useState<boolean>();

  async function signUp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email'));
    setPending(true);
    const { error } = await supabase.auth.signUp({
      email,
      password: String(form.get('password')),
      options: { captchaToken, emailRedirectTo: window.location.origin },
    });
    setPending(false);
    setAttempt((n) => n + 1);
    if (error) setError(signUpErrorMessage(error));
    else onSignedUp(email);
  }

  return (
    <form
      className="sign-up-form"
      onSubmit={signUp}
      onChange={(event) => setFieldsValid(event.currentTarget.checkValidity())}
    >
      <TextInput label="Email" name="email" type="email" autoComplete="email" />
      <TextInput
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        onChange={setPassword}
      />
      <PasswordChecklist password={password} />
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <Captcha key={attempt} onToken={setCaptchaToken} />
      <Button
        disabled={
          pending || !captchaToken || !fieldsValid || !meetsEveryRule(password)
        }
      >
        Sign up
      </Button>
    </form>
  );
}
