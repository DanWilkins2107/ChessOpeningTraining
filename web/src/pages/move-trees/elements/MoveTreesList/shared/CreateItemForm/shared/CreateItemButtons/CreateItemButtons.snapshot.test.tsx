import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CreateItemButtons } from './CreateItemButtons';

describe('CreateItemButtons', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <CreateItemButtons name="Dutch" pending={false} onCancel={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
