import type { ReactNode } from 'react';
import './FolderMenuItem.css';

const VARIANT_CLASS = {
  plain: 'folder-menu-item',
  danger: 'folder-menu-item folder-menu-item-danger',
  // Only on touch, where the row has no button for it.
  touch: 'folder-menu-item folder-menu-item-touch',
} as const;

type FolderMenuItemProps = {
  menuId: string;
  label: string;
  icon: ReactNode;
  variant?: keyof typeof VARIANT_CLASS;
  onClick: () => void;
};

export function FolderMenuItem({
  menuId,
  label,
  icon,
  variant = 'plain',
  onClick,
}: FolderMenuItemProps) {
  return (
    <button
      type="button"
      className={VARIANT_CLASS[variant]}
      popoverTarget={menuId}
      popoverTargetAction="hide"
      onClick={onClick}
    >
      <span className="folder-menu-item-icon">{icon}</span>
      {label}
    </button>
  );
}
