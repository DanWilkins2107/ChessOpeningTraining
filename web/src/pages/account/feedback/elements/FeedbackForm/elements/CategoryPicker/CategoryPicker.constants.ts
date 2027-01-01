import type { FeedbackCategory } from '../../shared/FeedbackCategory/FeedbackCategory';

export const CATEGORIES: { value: FeedbackCategory; label: string }[] = [
  { value: 'existing_feature', label: 'Improve an existing feature' },
  { value: 'new_feature', label: 'New feature' },
  { value: 'bug_fix', label: 'Bug fix' },
];
