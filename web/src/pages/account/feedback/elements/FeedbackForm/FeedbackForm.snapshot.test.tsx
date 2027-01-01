import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FeedbackForm } from './FeedbackForm';

describe('FeedbackForm', () => {
  it('matches snapshot', () => {
    const { container } = render(<FeedbackForm />);
    expect(container).toMatchSnapshot();
  });
});
