import type { OptionProps } from '../../shared/OptionProps';
import './OptionB.css';

export function OptionB({ moves }: OptionProps) {
  return <p>Option B {moves.length}</p>;
}
