import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EmptyRepertoireCard } from './EmptyRepertoireCard';

describe('EmptyRepertoireCard', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <EmptyRepertoireCard title="Nothing here">Actions</EmptyRepertoireCard>,
    );
    expect(container).toMatchSnapshot();
  });
});
