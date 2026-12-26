import { useState } from 'react';
import { useOutlet } from 'react-router-dom';
import { ACCOUNT_ROUTE_PATH } from '../router.constants';
import { ChangePasswordForm } from './elements/ChangePasswordForm/ChangePasswordForm';
import { PageCard } from '../../../shared/PageCard/PageCard';
import { PageCardLink } from '../../../shared/PageCardLink/PageCardLink';

export function ChangePassword() {
  const [pendingPassword, setPendingPassword] = useState<string>();
  const confirmation = useOutlet(pendingPassword);

  return (
    <PageCard heading="Change password">
      {confirmation ?? <ChangePasswordForm onCodeSent={setPendingPassword} />}
      <PageCardLink to={ACCOUNT_ROUTE_PATH}>Back to account</PageCardLink>
    </PageCard>
  );
}
