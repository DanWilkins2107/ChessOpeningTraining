import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { SaveAlert } from './SaveAlert';

it('offers retry alone for unsaved answers', () => {
  const { container } = render(
    <SaveAlert latest="answers" busy={false} onRetry={() => {}} />,
  );
  expect(container).toMatchSnapshot();
});
