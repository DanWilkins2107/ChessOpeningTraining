import { CreateItemButtons } from '../../../../shared/CreateItemButtons/CreateItemButtons';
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
      <CreateItemButtons name={name} pending={pending} onCancel={onCancel} />
    </div>
  );
}
