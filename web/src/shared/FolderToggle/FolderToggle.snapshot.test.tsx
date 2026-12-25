import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FolderToggle } from './FolderToggle';

describe('FolderToggle', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <FolderToggle
        name="London"
        expanded={false}
        controls="kids"
        onToggle={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
