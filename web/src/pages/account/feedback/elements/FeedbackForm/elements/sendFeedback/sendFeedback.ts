import type { FeedbackCategory } from '../../shared/FeedbackCategory/FeedbackCategory';

type Feedback = { category: FeedbackCategory; text: string };

// TODO 50678056 2027-02-25: replace this stub, which saves nothing, with a real save.
// Add ?submit=error to the URL to see it fail.
export const sendFeedback: (
  feedback: Feedback,
) => Promise<{ error: boolean }> = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1200));
  const params = new URLSearchParams(window.location.search);
  return { error: params.get('submit') === 'error' };
};
