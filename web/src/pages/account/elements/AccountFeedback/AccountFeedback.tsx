import { ACCOUNT_FEEDBACK_ROUTE_PATH } from '../../feedback/router.constants';
import { AccountLinkRow } from '../../shared/AccountLinkRow/AccountLinkRow';

export function AccountFeedback() {
  return (
    <AccountLinkRow
      to={ACCOUNT_FEEDBACK_ROUTE_PATH}
      label="Suggest an improvement"
      action="Suggest an improvement"
    />
  );
}
