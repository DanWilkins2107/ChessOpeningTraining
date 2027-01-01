import { useId } from 'react';
import type { FeedbackCategory } from '../../shared/FeedbackCategory/FeedbackCategory';
import './CategoryPicker.css';

const CATEGORIES: { value: FeedbackCategory; label: string }[] = [
  { value: 'existing_feature', label: 'Improve an existing feature' },
  { value: 'new_feature', label: 'New feature' },
  { value: 'bug_fix', label: 'Bug fix' },
];

type CategoryPickerProps = {
  category?: FeedbackCategory;
  disabled: boolean;
  onChange: (category: FeedbackCategory) => void;
};

export function CategoryPicker({
  category,
  disabled,
  onChange,
}: CategoryPickerProps) {
  const name = useId();

  return (
    <fieldset className="category-picker" disabled={disabled}>
      <legend className="category-picker-legend">
        What kind of suggestion is it?
      </legend>
      {CATEGORIES.map(({ value, label }) => (
        <label key={value} className="category-picker-option">
          <input
            className="category-picker-radio"
            type="radio"
            name={name}
            checked={category === value}
            onChange={() => onChange(value)}
          />
          {label}
        </label>
      ))}
    </fieldset>
  );
}
