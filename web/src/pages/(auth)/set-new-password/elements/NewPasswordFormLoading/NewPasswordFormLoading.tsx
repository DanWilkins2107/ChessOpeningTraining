import { Skeleton } from '../../../../../shared/Skeleton/Skeleton';
import './NewPasswordFormLoading.css';

export function NewPasswordFormLoading() {
  return (
    <div
      role="status"
      aria-label="Checking your reset link"
      className="new-password-loading"
    >
      <div className="new-password-loading-input">
        <Skeleton className="new-password-loading-label" />
        <Skeleton className="new-password-loading-field" />
      </div>
      <div className="new-password-loading-input">
        <Skeleton className="new-password-loading-label new-password-loading-label-long" />
        <Skeleton className="new-password-loading-field" />
      </div>
      <Skeleton className="new-password-loading-button" />
    </div>
  );
}
