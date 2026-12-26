import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { holdCaptcha, passCaptchaWith } from '../../tests-shared/captchaChecks';
import { Captcha } from './Captcha';

afterEach(() => {
  vi.restoreAllMocks();
});

const renderCaptcha = () =>
  render(<Captcha token={undefined} onToken={() => {}} />).container;

describe('Captcha', () => {
  it('matches snapshot while loading', () => {
    expect(renderCaptcha()).toMatchSnapshot();
  });

  it('matches snapshot once the widget shows', async () => {
    holdCaptcha();
    const container = renderCaptcha();
    await vi.waitFor(() =>
      expect(screen.queryByRole('status')).not.toBeInTheDocument(),
    );
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot when failed', async () => {
    passCaptchaWith().mockRejectedValueOnce(new Error('Failed'));
    const container = renderCaptcha();
    await screen.findByRole('alert');
    expect(container).toMatchSnapshot();
  });
});
