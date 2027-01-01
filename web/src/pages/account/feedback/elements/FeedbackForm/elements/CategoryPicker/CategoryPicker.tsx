import { RadioGroup } from '../../../../../../../shared/RadioGroup/RadioGroup';
import type { FeedbackCategory } from '../../shared/FeedbackCategory/FeedbackCategory';
import { CATEGORIES } from './CategoryPicker.constants';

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
