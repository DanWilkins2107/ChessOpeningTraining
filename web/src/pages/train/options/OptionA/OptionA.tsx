import type { OptionProps } from '../../shared/OptionProps';
import './OptionA.css';

export function OptionA({ moves }: OptionProps) {
  return <p>Option A {moves.length}</p>;
}
