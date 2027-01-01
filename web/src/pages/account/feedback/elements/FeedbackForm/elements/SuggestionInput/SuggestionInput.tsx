import { useId } from 'react';
import { MAX_LENGTH } from './SuggestionInput.constants';
import './SuggestionInput.css';

type SuggestionInputProps = {
  text: string;
  readOnly: boolean;
  onChange: (text: string) => void;
};

export function SuggestionInput({
  text,
  readOnly,
  onChange,
}: SuggestionInputProps) {
  const id = useId();
  const countId = `${id}-count`;

  return (
    <div className="suggestion-input">
      <label className="suggestion-input-label" htmlFor={id}>
        What would make ChessTrees better?
      </label>
      <textarea
        id={id}
        className="suggestion-input-field"
        rows={6}
        maxLength={MAX_LENGTH}
        placeholder="Something missing, confusing or annoying…"
        value={text}
        readOnly={readOnly}
        aria-describedby={countId}
        onChange={(event) => onChange(event.target.value)}
      />
      <p id={countId} className="suggestion-input-count">
        {text.length} / {MAX_LENGTH}
      </p>
    </div>
  );
}
