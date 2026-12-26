import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CrashPage } from './CrashPage';

describe('CrashPage', () => {
  it('matches snapshot', () => {
    const { container } = render(<CrashPage />);
    expect(container).toMatchSnapshot();
  });
});
