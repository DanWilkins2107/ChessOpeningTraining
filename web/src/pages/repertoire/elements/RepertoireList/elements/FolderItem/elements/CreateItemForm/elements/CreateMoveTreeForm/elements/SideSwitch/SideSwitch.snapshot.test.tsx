import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Side } from '../../../../../../../../../../../../shared/Side/Side';
import { SideSwitch } from './SideSwitch';

describe('SideSwitch', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <SideSwitch side={Side.White} onChange={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
