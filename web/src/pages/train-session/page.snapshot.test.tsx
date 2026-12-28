import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withQueryClient } from '../../tests-shared/withQueryClient';
import { TrainSession } from './page';

describe('TrainSession', () => {
  it('matches snapshot', () => {
    const { container } = render(withQueryClient(<TrainSession />));
    expect(container).toMatchSnapshot();
  });
});
