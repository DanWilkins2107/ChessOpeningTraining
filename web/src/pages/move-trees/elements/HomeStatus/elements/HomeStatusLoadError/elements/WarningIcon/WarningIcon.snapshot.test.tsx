import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WarningIcon } from './WarningIcon';

describe('WarningIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<WarningIcon className="icon" />);
    expect(container).toMatchSnapshot();
  });
});
