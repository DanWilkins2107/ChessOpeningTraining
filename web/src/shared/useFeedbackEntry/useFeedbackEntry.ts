import { useSearchParams } from 'react-router-dom';

// Prototype only: compares places for the feedback link.
// ?entry=account (default), ?entry=menu or ?entry=home.
export function useFeedbackEntry() {
  return useSearchParams()[0].get('entry') ?? 'account';
}
