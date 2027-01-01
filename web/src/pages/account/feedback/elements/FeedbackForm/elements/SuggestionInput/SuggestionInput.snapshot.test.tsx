import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SuggestionInput } from './SuggestionInput';

describe('SuggestionInput', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <SuggestionInput text="Dark mode" readOnly={false} onChange={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
