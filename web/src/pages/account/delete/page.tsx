import { ACCOUNT_ROUTE_PATH } from '../router.constants';
import { DeleteAccountForm } from './elements/DeleteAccountForm/DeleteAccountForm';
import { PageCard } from '../../../shared/PageCard/PageCard';
import { PageCardLink } from '../../../shared/PageCardLink/PageCardLink';

export function DeleteAccount() {
  return (
    <PageCard heading="Delete account" danger>
      <DeleteAccountForm />
      <PageCardLink to={ACCOUNT_ROUTE_PATH}>Back to account</PageCardLink>
    </PageCard>
  );
}
