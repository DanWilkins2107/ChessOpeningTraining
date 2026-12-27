import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ConflictActions } from './ConflictActions';

describe('ConflictActions', () => {
  it.each([false, true])('matches snapshot with busy %s', (busy) => {
    const { container } = render(
      <ConflictActions
        busy={busy}
        onOverwrite={() => {}}
        stopCountingAsUnsaved={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
