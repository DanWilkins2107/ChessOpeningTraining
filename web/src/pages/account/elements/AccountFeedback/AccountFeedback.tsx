import { useFeedbackEntry } from '../../../../shared/useFeedbackEntry/useFeedbackEntry';
import { ACCOUNT_FEEDBACK_ROUTE_PATH } from '../../feedback/router.constants';
import { AccountLinkRow } from '../AccountDetails/elements/AccountLinkRow/AccountLinkRow';
import { AccountSection } from '../AccountSection/AccountSection';

export function AccountFeedback() {
  if (useFeedbackEntry() !== 'account') return null;
  return (
    <AccountSection heading="Feedback">
      <AccountLinkRow
        to={ACCOUNT_FEEDBACK_ROUTE_PATH}
        label="Suggest an improvement"
        action="Suggest an improvement"
      />
    </AccountSection>
  );
}
