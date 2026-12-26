import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TitleName } from './TitleName';

describe('TitleName', () => {
  it('matches snapshot', () => {
    const { container } = render(<TitleName name="Italian" />);
    expect(container).toMatchSnapshot();
  });
});
