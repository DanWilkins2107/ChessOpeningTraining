import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SaveLockCard } from './SaveLockCard';

describe('SaveLockCard', () => {
  it.each(['failed', 'conflict'] as const)(
    'matches snapshot when %s',
    (reason) => {
      const { container } = render(
        <SaveLockCard
          lock={{ reason, busy: false }}
          focusAfter={{ current: null }}
          onRetry={() => {}}
          onRevert={() => {}}
          onOverwrite={() => {}}
        />,
      );
      expect(container).toMatchSnapshot();
    },
  );
});
