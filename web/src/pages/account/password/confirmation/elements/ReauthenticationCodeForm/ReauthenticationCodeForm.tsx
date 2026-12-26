import type { FormEvent } from 'react';
import { Button } from '../../../../../../shared/Button/Button';
import { ErrorMessage } from '../../../../../../shared/ErrorMessage/ErrorMessage';
import { FormColumn } from '../../../../../../shared/FormColumn/FormColumn';
import { ReauthenticationCodeInput } from './elements/ReauthenticationCodeInput/ReauthenticationCodeInput';

type ReauthenticationCodeFormProps = {
  pending: boolean;
  error?: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => unknown;
};

export function ReauthenticationCodeForm({
  pending,
  error,
  onSubmit,
}: ReauthenticationCodeFormProps) {
  return (
    <FormColumn onSubmit={onSubmit}>
      <ReauthenticationCodeInput />
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <Button disabled={pending}>Confirm</Button>
    </FormColumn>
  );
}
