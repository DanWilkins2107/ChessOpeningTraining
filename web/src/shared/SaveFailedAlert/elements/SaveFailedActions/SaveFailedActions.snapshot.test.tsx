import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SaveFailedActions } from './SaveFailedActions';

describe('SaveFailedActions', () => {
  it.each([false, true])('matches snapshot with busy %s', (busy) => {
    const { container } = render(
      <SaveFailedActions busy={busy} onRetry={() => {}} onRevert={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
