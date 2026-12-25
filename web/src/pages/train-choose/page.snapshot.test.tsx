import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { TrainChoose } from './page';

describe('TrainChoose', () => {
  it('matches snapshot', () => {
    const { container } = render(<TrainChoose />, { wrapper: MemoryRouter });
    expect(container).toMatchSnapshot();
  });
});
