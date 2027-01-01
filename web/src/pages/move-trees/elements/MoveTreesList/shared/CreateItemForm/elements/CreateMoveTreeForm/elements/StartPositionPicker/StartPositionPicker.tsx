import type { Ref } from 'react';
import type { StartOption } from '../../shared/StartOption/StartOption';
import { RadioGroup } from '../../../../../../../../../../shared/RadioGroup/RadioGroup';
import { TextInput } from '../../../../../../../../../../shared/TextInput/TextInput';
import { START_OPTIONS } from './StartPositionPicker.constants';
import './StartPositionPicker.css';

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
  return (
    <RadioGroup
      legend="Start position"
      options={START_OPTIONS}
      value={option}
      onChange={onOptionChange}
    >
      {option === 'fen' && (
        <div className="start-position-picker-fen">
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
        </div>
      )}
    </RadioGroup>
  );
}
