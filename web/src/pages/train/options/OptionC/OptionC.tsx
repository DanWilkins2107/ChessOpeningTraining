import type { OptionProps } from '../../shared/OptionProps';
import './OptionC.css';

export function OptionC({ moves }: OptionProps) {
  return <p>Option C {moves.length}</p>;
}
