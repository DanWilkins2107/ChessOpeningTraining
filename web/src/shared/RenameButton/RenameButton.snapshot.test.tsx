import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RenameButton } from './RenameButton';

describe('RenameButton', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <RenameButton name="Italian" focus={false} onClick={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
