import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { withQueryClient } from '../../tests-shared/withQueryClient';
import { Training } from './page';

describe('Training', () => {
  it('matches snapshot', () => {
    const { container } = render(withQueryClient(<Training />), {
      wrapper: MemoryRouter,
    });
    expect(container).toMatchSnapshot();
  });
});
