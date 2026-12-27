import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { ClosingSection } from './ClosingSection';

describe('ClosingSection', () => {
  it('matches snapshot', () => {
    const { container } = render(<ClosingSection />, { wrapper: MemoryRouter });
    expect(container).toMatchSnapshot();
  });
});
