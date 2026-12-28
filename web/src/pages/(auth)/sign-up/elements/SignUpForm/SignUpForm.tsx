import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../../shared/Button/Button';
import { Captcha } from '../../../../../shared/Captcha/Captcha';
import { ErrorMessage } from '../../../../../shared/ErrorMessage/ErrorMessage';
import { FormColumn } from '../../../../../shared/FormColumn/FormColumn';
import { meetsEveryRule } from '../../../../../shared/meetsEveryRule/meetsEveryRule';
import { PasswordChecklist } from '../../../../../shared/PasswordChecklist/PasswordChecklist';
import type { ReadyMadeMoveTree } from '../../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { TextInput } from '../../../../../shared/TextInput/TextInput';
import { supabase } from '../../../../../supabase';
import { signUpErrorMessage } from './elements/signUpErrorMessage/signUpErrorMessage';

type SignUpFormProps = {
  pickedTree?: ReadyMadeMoveTree;
  onSignedUp: (email: string) => void;
};

export function SignUpForm({ pickedTree, onSignedUp }: SignUpFormProps) {
  const [pending, setPending] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string>();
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
      options: {
        captchaToken,
        emailRedirectTo: window.location.origin,
        // Kept on the account, so it's there whichever device they confirm on.
        // Users can edit this, so check the ID again when reading it.
        data: pickedTree && { picked_move_tree_id: pickedTree.id },
      },
    });
    setPending(false);
    setCaptchaToken(undefined);
    if (error) setError(signUpErrorMessage(error));
    else onSignedUp(email);
  }

  return (
    <FormColumn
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
      <Captcha token={captchaToken} onToken={setCaptchaToken} />
      <Button
        disabled={
          pending || !captchaToken || !fieldsValid || !meetsEveryRule(password)
        }
      >
        Sign up
      </Button>
    </FormColumn>
  );
}
