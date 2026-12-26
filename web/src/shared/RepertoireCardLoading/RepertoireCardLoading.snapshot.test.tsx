import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RepertoireCardLoading } from './RepertoireCardLoading';

describe('RepertoireCardLoading', () => {
  it('matches snapshot', () => {
    const { container } = render(<RepertoireCardLoading />);
    expect(container).toMatchSnapshot();
  });
});
