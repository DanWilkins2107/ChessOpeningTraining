// TODO 50678056 2027-02-25: replace this stub with a real save.
// Add ?submit=error to the URL to see it fail.
export async function sendFeedback(text: string): Promise<{ error: boolean }> {
  console.info('Feedback not saved yet:', text);
  await new Promise((resolve) => setTimeout(resolve, 1200));
  const params = new URLSearchParams(window.location.search);
  return { error: params.get('submit') === 'error' };
}
