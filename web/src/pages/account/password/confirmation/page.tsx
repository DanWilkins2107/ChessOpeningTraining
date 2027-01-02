import { useState } from 'react';
import type { FormEvent } from 'react';
import { Navigate, useOutletContext } from 'react-router-dom';
import { newPasswordErrorMessage } from '../../../../shared/newPasswordErrorMessage/newPasswordErrorMessage';
import { SuccessMessage } from '../../../../shared/SuccessMessage/SuccessMessage';
import { supabase } from '../../../../supabase';
import { ReauthenticationCodeForm } from './elements/ReauthenticationCodeForm/ReauthenticationCodeForm';
import { PASSWORD_CHANGED_MESSAGE } from '../page.constants';

type Confirmation =
  | { status: 'enteringCode' }
  | { status: 'confirming' }
  | { status: 'rejected'; message: string }
  | { status: 'changed' };

export function ChangePasswordConfirmation() {
  const pendingPassword = useOutletContext<string | undefined>();
  const [confirmation, setConfirmation] = useState<Confirmation>({
    status: 'enteringCode',
  });

  if (pendingPassword === undefined) return <Navigate to=".." replace />;
  if (confirmation.status === 'changed')
    return <SuccessMessage>{PASSWORD_CHANGED_MESSAGE}</SuccessMessage>;

  async function confirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nonce = String(new FormData(event.currentTarget).get('code'));
    setConfirmation({ status: 'confirming' });
    const { error } = await supabase.auth.updateUser({
      password: pendingPassword,
      nonce,
    });
    setConfirmation(
      error
        ? { status: 'rejected', message: newPasswordErrorMessage(error) }
        : { status: 'changed' },
    );
  }

  return (
    <ReauthenticationCodeForm
      pending={confirmation.status === 'confirming'}
      error={
        confirmation.status === 'rejected' ? confirmation.message : undefined
      }
      onSubmit={confirm}
    />
  );
}
