import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Side } from '../Side/Side';
import { KingTile } from './KingTile';

describe('KingTile', () => {
  it.each(Object.values(Side))('matches snapshot for %s', (side) => {
    const { container } = render(<KingTile side={side} />);
    expect(container).toMatchSnapshot();
  });
});
