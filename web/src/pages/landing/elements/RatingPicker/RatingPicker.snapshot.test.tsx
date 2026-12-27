import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { RatingPicker } from './RatingPicker';

describe('RatingPicker', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MemoryRouter>
        <RatingPicker picked onPick={() => {}} />
      </MemoryRouter>,
    );
    expect(container).toMatchSnapshot();
  });
});
