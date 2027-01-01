import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withQueryClient } from '../../tests-shared/withQueryClient';
import { MoveTrees } from './page';

describe('MoveTrees', () => {
  it('matches snapshot', () => {
    const { container } = render(withQueryClient(<MoveTrees />));
    expect(container).toMatchSnapshot();
  });
});
