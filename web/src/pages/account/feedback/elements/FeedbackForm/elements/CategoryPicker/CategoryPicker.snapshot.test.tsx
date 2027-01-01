import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CategoryPicker } from './CategoryPicker';

describe('CategoryPicker', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <CategoryPicker
        category="new_feature"
        disabled={false}
        autoFocus={false}
        onChange={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
