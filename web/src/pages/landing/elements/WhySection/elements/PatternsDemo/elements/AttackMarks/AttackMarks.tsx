import { Side } from '../../../../../../../../shared/Side/Side';
import { squareCentre } from '../../../../../../../../shared/squareCentre/squareCentre';
import './AttackMarks.css';

type AttackMarksProps = {
  from: string;
  targets: string[];
};

export function AttackMarks({ from, targets }: AttackMarksProps) {
  const movedPieceCentre = squareCentre(from, Side.White);

  return (
    <svg className="attack-marks" viewBox="0 0 8 8">
      {targets.map((target) => {
        const { x, y } = squareCentre(target, Side.White);
        return (
          <g key={target} data-target={target}>
            <rect x={x - 0.5} y={y - 0.5} width="1" height="1" />
            <line
              x1={movedPieceCentre.x}
              y1={movedPieceCentre.y}
              x2={x}
              y2={y}
            />
          </g>
        );
      })}
    </svg>
  );
}
