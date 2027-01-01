import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { SaveFailedAlert } from './SaveFailedAlert';

it('offers retry alone for unsaved answers', () => {
  const { container } = render(
    <SaveFailedAlert unsavedWork="answers" busy={false} onRetry={() => {}} />,
  );
  expect(container).toMatchSnapshot();
});
