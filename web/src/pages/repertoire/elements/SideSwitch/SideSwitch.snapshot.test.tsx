import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SideSwitch } from './SideSwitch';

describe('SideSwitch', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <SideSwitch side="white" onChange={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
