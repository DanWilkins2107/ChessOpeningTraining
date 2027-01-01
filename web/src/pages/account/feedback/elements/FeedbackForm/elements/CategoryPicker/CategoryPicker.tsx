import { RadioGroup } from '../../../../../../../shared/RadioGroup/RadioGroup';
import type { FeedbackCategory } from '../../shared/FeedbackCategory/FeedbackCategory';

const CATEGORIES: { value: FeedbackCategory; label: string }[] = [
  { value: 'existing_feature', label: 'Improve an existing feature' },
  { value: 'new_feature', label: 'New feature' },
  { value: 'bug_fix', label: 'Bug fix' },
];

type CategoryPickerProps = {
  category?: FeedbackCategory;
  disabled: boolean;
  autoFocus: boolean;
  onChange: (category: FeedbackCategory) => void;
};

export function CategoryPicker({
  category,
  disabled,
  autoFocus,
  onChange,
}: CategoryPickerProps) {
  return (
    <RadioGroup
      legend="What kind of suggestion is it?"
      options={CATEGORIES}
      value={category}
      disabled={disabled}
      autoFocus={autoFocus}
      onChange={onChange}
    />
  );
}
