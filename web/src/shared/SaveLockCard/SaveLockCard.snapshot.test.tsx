import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { SaveLockCard } from './SaveLockCard';

it('offers retry alone for unsaved answers', () => {
  const { container } = render(
    <SaveLockCard latest="answers" busy={false} onRetry={() => {}} />,
  );
  expect(container).toMatchSnapshot();
});
