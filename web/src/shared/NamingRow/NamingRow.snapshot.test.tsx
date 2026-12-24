import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NamingRow } from './NamingRow';

describe('NamingRow', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <NamingRow onSubmit={() => {}} error="Name taken">
        <input aria-label="Name" />
      </NamingRow>,
    );
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot when compact and plain', () => {
    const { container } = render(
      <NamingRow compact plain onSubmit={() => {}}>
        <input aria-label="Name" />
      </NamingRow>,
    );
    expect(container).toMatchSnapshot();
  });
});
