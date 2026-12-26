import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RepertoireRow } from './RepertoireRow';

describe('RepertoireRow', () => {
  it.each([undefined, true])('matches snapshot when open is %s', (open) => {
    const { container } = render(
      <RepertoireRow
        item={{ id: 'a4f1', kind: 'folder' }}
        open={open}
        actions="Actions"
      >
        London
      </RepertoireRow>,
    );
    expect(container).toMatchSnapshot();
  });
});
