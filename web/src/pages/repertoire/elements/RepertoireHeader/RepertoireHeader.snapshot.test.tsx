import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RepertoireHeader } from './RepertoireHeader';

describe('RepertoireHeader', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <RepertoireHeader>
        <button type="button">Action</button>
      </RepertoireHeader>,
    );
    expect(container).toMatchSnapshot();
  });
});
