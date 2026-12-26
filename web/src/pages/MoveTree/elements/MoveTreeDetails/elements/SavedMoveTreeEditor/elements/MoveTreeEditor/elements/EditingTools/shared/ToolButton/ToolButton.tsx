import type { ComponentType } from 'react';
import './ToolButton.css';

type ToolButtonProps = {
  icon: ComponentType<{ className: string }>;
  disabled: boolean;
  danger?: boolean;
  onClick?: () => void;
  children: string;
};

export function ToolButton({
  icon: Icon,
  disabled,
  danger = false,
  onClick,
  children,
}: ToolButtonProps) {
  return (
    <button
      type="button"
      className={danger ? 'tool-button tool-button-danger' : 'tool-button'}
      disabled={disabled}
      onClick={onClick}
    >
      <Icon className="tool-button-icon" />
      {children}
    </button>
  );
}
