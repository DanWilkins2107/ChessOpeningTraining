import { Link, useSearchParams } from 'react-router-dom';
import type { StepId } from '../../../../shared/steps/steps.constants';
import './BackLink.css';

export function BackLink({ to }: { to: StepId }) {
  const [params] = useSearchParams();
  const search = new URLSearchParams(params);
  search.set('step', to);
  return (
    <Link to={{ search: search.toString() }} className="back-link">
      ← Back
    </Link>
  );
}
