import { ACCOUNT_ROUTE_PATH } from '../router.constants';
import { PageCard } from '../../../shared/PageCard/PageCard';
import { PageCardLink } from '../../../shared/PageCardLink/PageCardLink';
import { FeedbackForm } from './elements/FeedbackForm/FeedbackForm';

export function Feedback() {
  return (
    <PageCard heading="Suggest an improvement" wide>
      <FeedbackForm />
      <PageCardLink to={ACCOUNT_ROUTE_PATH}>Back to account</PageCardLink>
    </PageCard>
  );
}
