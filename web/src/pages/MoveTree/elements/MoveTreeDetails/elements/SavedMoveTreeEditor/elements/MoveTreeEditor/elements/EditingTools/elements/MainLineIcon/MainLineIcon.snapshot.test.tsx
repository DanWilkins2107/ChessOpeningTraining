import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MainLineIcon } from './MainLineIcon';

describe('MainLineIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<MainLineIcon className="icon" />);
    expect(container).toMatchSnapshot();
  });
});
