import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withQueryClient } from '../../tests-shared/withQueryClient';
import { TrainChoose } from './page';

describe('TrainChoose', () => {
  it('matches snapshot', () => {
    const { container } = render(withQueryClient(<TrainChoose />));
    expect(container).toMatchSnapshot();
  });
});
