import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ToggleSwitch } from './ToggleSwitch';

describe('ToggleSwitch', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <ToggleSwitch id="hints" checked={false} onChange={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot when small and on', () => {
    const { container } = render(
      <ToggleSwitch label="Engine" small checked onChange={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
