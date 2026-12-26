import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { NothingToTrain } from './NothingToTrain';

describe('NothingToTrain', () => {
  it('matches snapshot', () => {
    const { container } = render(<NothingToTrain />, { wrapper: MemoryRouter });
    expect(container).toMatchSnapshot();
  });
});
