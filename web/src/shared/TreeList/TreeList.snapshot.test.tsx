import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TreeList } from './TreeList';

describe('TreeList', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <TreeList>
        <li>Najdorf</li>
      </TreeList>,
    );
    expect(container).toMatchSnapshot();
  });
});
