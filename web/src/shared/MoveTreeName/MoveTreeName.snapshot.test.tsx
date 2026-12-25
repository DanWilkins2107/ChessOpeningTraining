import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveTreeName } from './MoveTreeName';

describe('MoveTreeName', () => {
  it('matches snapshot', () => {
    const { container } = render(<MoveTreeName name="Najdorf" side="black" />);
    expect(container).toMatchSnapshot();
  });
});
