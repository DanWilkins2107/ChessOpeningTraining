import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PanelEmptyState } from './PanelEmptyState';

describe('PanelEmptyState', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <PanelEmptyState title="No moves yet" hint="Play a move." />,
    );
    expect(container).toMatchSnapshot();
  });
});
