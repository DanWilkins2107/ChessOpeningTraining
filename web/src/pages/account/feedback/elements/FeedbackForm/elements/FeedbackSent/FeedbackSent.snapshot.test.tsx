import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FeedbackSent } from './FeedbackSent';

describe('FeedbackSent', () => {
  it('matches snapshot', () => {
    const { container } = render(<FeedbackSent onSuggestAnother={() => {}} />);
    expect(container).toMatchSnapshot();
  });
});
