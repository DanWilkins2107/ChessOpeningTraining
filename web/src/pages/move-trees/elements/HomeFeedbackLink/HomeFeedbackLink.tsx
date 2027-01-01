import { Link } from 'react-router-dom';
import { useFeedbackEntry } from '../../../../shared/useFeedbackEntry/useFeedbackEntry';
import { ACCOUNT_FEEDBACK_ROUTE_PATH } from '../../../account/feedback/router.constants';
import './HomeFeedbackLink.css';

export function HomeFeedbackLink() {
  if (useFeedbackEntry() !== 'home') return null;
  return (
    <Link to={ACCOUNT_FEEDBACK_ROUTE_PATH} className="home-feedback-link">
      Suggest an improvement
    </Link>
  );
}
