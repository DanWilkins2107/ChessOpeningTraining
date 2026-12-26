import type { ComponentProps } from 'react';
import './FormColumn.css';

type FormColumnProps = Pick<
  ComponentProps<'form'>,
  'onSubmit' | 'onChange' | 'children'
>;

export function FormColumn({ onSubmit, onChange, children }: FormColumnProps) {
  return (
    <form className="form-column" onSubmit={onSubmit} onChange={onChange}>
      {children}
    </form>
  );
}
