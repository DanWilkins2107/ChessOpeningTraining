import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NewPasswordFormLoading } from './NewPasswordFormLoading';

describe('NewPasswordFormLoading', () => {
  it('matches snapshot', () => {
    const { container } = render(<NewPasswordFormLoading />);
    expect(container).toMatchSnapshot();
  });
});
