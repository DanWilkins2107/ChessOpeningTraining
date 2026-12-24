import type { ComponentType } from 'react';
import './ToolButton.css';

type ToolButtonProps = {
  icon: ComponentType<{ className: string }>;
  disabled: boolean;
  danger?: boolean;
  children: string;
};

export function ToolButton({
  icon: Icon,
  disabled,
  danger = false,
  children,
}: ToolButtonProps) {
  return (
    <button
      type="button"
      className={danger ? 'tool-button tool-button-danger' : 'tool-button'}
      disabled={disabled}
    >
      <Icon className="tool-button-icon" />
      {children}
    </button>
  );
}
