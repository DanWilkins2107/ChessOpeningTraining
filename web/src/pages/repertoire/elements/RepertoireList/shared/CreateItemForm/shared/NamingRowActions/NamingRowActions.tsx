import { Button } from '../../../../../../../../shared/Button/Button';
import './NamingRowActions.css';

type NamingRowActionsProps = {
  name: string;
  pending: boolean;
  onCancel: () => void;
};

export function NamingRowActions({
  name,
  pending,
  onCancel,
}: NamingRowActionsProps) {
  return (
    <div className="naming-row-actions">
      <Button disabled={pending} variant="secondary" onClick={onCancel}>
        Cancel
      </Button>
      <Button disabled={pending || name.trim() === ''}>Create</Button>
    </div>
  );
}
