import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AccountSection } from './AccountSection';

describe('AccountSection', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <AccountSection heading="Preferences">
        <p>Row</p>
      </AccountSection>,
    );
    expect(container).toMatchSnapshot();
  });
});
