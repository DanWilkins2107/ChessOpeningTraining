import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RowMenu } from './RowMenu';

describe('RowMenu', () => {
  it('matches snapshot', () => {
    const { container } = render(<RowMenu name="London" actions={[]} />);
    expect(container).toMatchSnapshot();
  });
});
