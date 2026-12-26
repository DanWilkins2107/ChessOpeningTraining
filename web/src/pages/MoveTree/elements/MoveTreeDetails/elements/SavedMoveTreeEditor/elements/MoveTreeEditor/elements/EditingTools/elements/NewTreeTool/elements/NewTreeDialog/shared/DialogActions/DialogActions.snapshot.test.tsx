import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DialogActions } from './DialogActions';

describe('DialogActions', () => {
  it('matches snapshot', () => {
    const { container } = render(<DialogActions>Create</DialogActions>);
    expect(container).toMatchSnapshot();
  });
});
