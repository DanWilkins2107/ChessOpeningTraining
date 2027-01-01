import type { RowMenuAction } from '../../shared/RowMenuAction/RowMenuAction';
import './RowMenuItem.css';

const VARIANT_CLASS = {
  plain: 'row-menu-item',
  danger: 'row-menu-item row-menu-item-danger',
  touchOnly: 'row-menu-item row-menu-item-touch',
} as const;

type RowMenuItemProps = {
  menuId: string;
  action: RowMenuAction;
};

export function RowMenuItem({
  menuId,
  action: { label, icon, variant = 'plain', onClick },
}: RowMenuItemProps) {
  return (
    <button
      type="button"
      className={VARIANT_CLASS[variant]}
      popoverTarget={menuId}
      popoverTargetAction="hide"
      onClick={onClick}
    >
      <span className="row-menu-item-icon">{icon}</span>
      {label}
    </button>
  );
}
