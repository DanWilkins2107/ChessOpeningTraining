import { useId } from 'react';
import type { Ref } from 'react';
import type { StartOption } from '../../shared/StartOption/StartOption';
import { TextInput } from '../../../../../../../../../../shared/TextInput/TextInput';
import './StartPositionPicker.css';

const OPTIONS: { value: StartOption; label: string }[] = [
  { value: 'standard', label: 'Standard' },
  { value: 'setup', label: 'Set up a position' },
  { value: 'fen', label: 'Use a FEN' },
];

type StartPositionPickerProps = {
  option: StartOption;
  fen: string;
  fenError?: string;
  fenRef?: Ref<HTMLInputElement>;
  onOptionChange: (option: StartOption) => void;
  onFenChange: (fen: string) => void;
};

export function StartPositionPicker({
  option,
  fen,
  fenError,
  fenRef,
  onOptionChange,
  onFenChange,
}: StartPositionPickerProps) {
  const name = useId();

  return (
    <fieldset className="start-position-picker">
      <legend className="start-position-picker-legend">Start position</legend>
      {OPTIONS.map(({ value, label }) => (
        <label key={value} className="start-position-picker-option">
          <input
            className="start-position-picker-radio"
            type="radio"
            name={name}
            checked={option === value}
            onChange={() => onOptionChange(value)}
          />
          {label}
        </label>
      ))}
      {option === 'fen' && (
        <TextInput
          ref={fenRef}
          label="FEN"
          labelHidden
          name="fen"
          type="text"
          autoComplete="off"
          placeholder="Paste a FEN"
          spellCheck={false}
          defaultValue={fen}
          error={fenError}
          onChange={onFenChange}
        />
      )}
    </fieldset>
  );
}
