import { ACCOUNT_ROUTE_PATH } from '../router.constants';
import { ChangeEmailForm } from './elements/ChangeEmailForm/ChangeEmailForm';
import { PageCard } from '../../../shared/PageCard/PageCard';
import { PageCardLink } from '../../../shared/PageCardLink/PageCardLink';
import './page.css';

export function ChangeEmail() {
  return (
    <PageCard heading="Change email">
      <div className="change-email-form">
        <ChangeEmailForm />
      </div>
      <PageCardLink to={ACCOUNT_ROUTE_PATH}>Back to account</PageCardLink>
    </PageCard>
  );
}
