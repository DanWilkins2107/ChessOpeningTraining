import { Side } from '../../../../../shared/Side/Side';
import { LineBoard } from './LineBoard';

export function Backdrop() {
  return (
    <div className="why-backdrop" aria-hidden="true">
      <div>
        <LineBoard
          line="e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6"
          side={Side.White}
        />
      </div>
    </div>
  );
}
