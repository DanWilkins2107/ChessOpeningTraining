import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NamingRowActions } from './NamingRowActions';

describe('NamingRowActions', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <NamingRowActions name="Dutch" pending={false} onCancel={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
