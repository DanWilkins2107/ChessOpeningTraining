import type { RowMenuAction } from '../../shared/RowMenuAction/RowMenuAction';
import './RowMenuItem.css';

type RowMenuItemProps = {
  menuId: string;
  action: RowMenuAction;
};

export function RowMenuItem({
  menuId,
  action: { label, icon, variant = 'plain', onClick },
}: RowMenuItemProps) {
  const className = {
    plain: 'row-menu-item',
    danger: 'row-menu-item row-menu-item-danger',
    touch: 'row-menu-item row-menu-item-touch',
  }[variant];

  return (
    <button
      type="button"
      className={className}
      popoverTarget={menuId}
      popoverTargetAction="hide"
      onClick={onClick}
    >
      <span className="row-menu-item-icon">{icon}</span>
      {label}
    </button>
  );
}
