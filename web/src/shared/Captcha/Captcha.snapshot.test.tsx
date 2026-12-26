import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Captcha } from './Captcha';

describe('Captcha', () => {
  it('matches snapshot while loading', () => {
    const { container } = render(
      <Captcha token={undefined} onToken={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot once passed', () => {
    const { container } = render(<Captcha token="token" onToken={() => {}} />);
    expect(container).toMatchSnapshot();
  });
});
