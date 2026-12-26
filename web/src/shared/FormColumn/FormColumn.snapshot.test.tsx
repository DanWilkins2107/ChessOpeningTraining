import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FormColumn } from './FormColumn';

describe('FormColumn', () => {
  it('matches snapshot', () => {
    const { container } = render(<FormColumn>Fields</FormColumn>);
    expect(container).toMatchSnapshot();
  });
});
