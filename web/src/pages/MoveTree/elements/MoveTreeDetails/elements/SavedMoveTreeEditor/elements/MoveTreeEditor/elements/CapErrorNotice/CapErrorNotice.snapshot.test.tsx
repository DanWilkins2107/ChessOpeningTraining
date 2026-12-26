import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CapErrorNotice } from './CapErrorNotice';

describe('CapErrorNotice', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <CapErrorNotice error={{ id: 1, cap: 'lines' }} onDismiss={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
