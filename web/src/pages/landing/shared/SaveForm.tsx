import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../../shared/Button/Button';
import { FormColumn } from '../../../shared/FormColumn/FormColumn';
import { meetsEveryRule } from '../../../shared/meetsEveryRule/meetsEveryRule';
import { PasswordChecklist } from '../../../shared/PasswordChecklist/PasswordChecklist';
import { TextInput } from '../../../shared/TextInput/TextInput';
import { SIGN_IN_ROUTE_PATH } from '../../(auth)/sign-in/router.constants';

type SaveFormProps = {
  heading: string;
  lead: string;
  action: string;
  /** What signing up kept, said again once the email is on its way. */
  kept?: string;
};

// Faked: submitting creates no account and sends no email.
export function SaveForm({ heading, lead, action, kept }: SaveFormProps) {
  const [password, setPassword] = useState('');
  const [valid, setValid] = useState(false);
  const [email, setEmail] = useState<string>();

  if (email) {
    return (
      <div className="save-form" role="status">
        <h2>Check your email</h2>
        <p className="save-form-lead">
          Follow the link we sent to <b>{email}</b> to finish signing up.
        </p>
        {kept && <p className="save-form-kept">{kept}</p>}
      </div>
    );
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setEmail(String(new FormData(event.currentTarget).get('email')));
  };

  return (
    <div className="save-form">
      <h2>{heading}</h2>
      <p className="save-form-lead">{lead}</p>
      <FormColumn
        onSubmit={submit}
        onChange={(event) => setValid(event.currentTarget.checkValidity())}
      >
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
          autoComplete="new-password"
          onChange={setPassword}
        />
        {/* Only once they start on it, so the form opens short. */}
        {password && <PasswordChecklist password={password} />}
        <Button disabled={!valid || !meetsEveryRule(password)}>{action}</Button>
      </FormColumn>
      <p className="save-form-switch">
        Have an account? <Link to={SIGN_IN_ROUTE_PATH}>Sign in</Link>
      </p>
    </div>
  );
}
