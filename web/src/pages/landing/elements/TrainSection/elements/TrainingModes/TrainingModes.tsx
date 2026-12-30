import { useId } from 'react';
import { ChevronIcon } from '../../../../../../shared/ChevronIcon/ChevronIcon';
import { TRAINING_MODES } from '../../shared/trainingModes/trainingModes.constants';
import './TrainingModes.css';

type TrainingModesProps = {
  /** The index of the open mode. */
  openIndex: number;
  /** Shown instead of the open mode's own text. */
  note?: string;
  onOpen: (mode: number) => void;
};

export function TrainingModes({ openIndex, note, onOpen }: TrainingModesProps) {
  const id = useId();

  return (
    <ul className="training-modes">
      {TRAINING_MODES.map(({ name, text }, i) => {
        const isOpen = i === openIndex;
        const shown = isOpen && note ? note : text;
        const bodyId = `${id}-${i}`;
        return (
          <li key={name} className="training-mode">
            <h3>
              <button
                type="button"
                className="training-mode-toggle"
                aria-expanded={isOpen}
                aria-controls={bodyId}
                onClick={() => onOpen(i)}
              >
                {name}
                <ChevronIcon className="training-mode-chevron" />
              </button>
            </h3>
            <div
              id={bodyId}
              className="training-mode-body"
              aria-hidden={!isOpen}
            >
              {/* The key makes new text fade in. */}
              <p key={shown}>{shown}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
