import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { Captcha } from './Captcha';
import * as captchaToken from './elements/requestCaptchaToken/requestCaptchaToken';

afterEach(() => {
  vi.restoreAllMocks();
});

// mock-reason: the stand-in always passes, so it can't be made to fail on demand.
const mockRequest = () => vi.spyOn(captchaToken, 'requestCaptchaToken');

const checkRunning = () =>
  screen.queryByRole('status', { name: 'Loading security check' });

it('hands over a token once the check passes', async () => {
  // Given a form with no token
  const onToken = vi.fn();

  // When the captcha renders
  render(<Captcha token={undefined} onToken={onToken} />);
  expect(checkRunning()).toBeInTheDocument();

  // Then it hands over a token
  await vi.waitFor(() => expect(onToken).toHaveBeenCalledOnce());
  expect(onToken).toHaveBeenCalledWith('stub-token');
});

it('shows the placeholder while the token is unused', () => {
  // Given a form holding a token
  const request = mockRequest();

  // When the captcha renders
  render(<Captcha token="token" onToken={() => {}} />);

  // Then it shows the placeholder, without asking for another token
  expect(screen.getByText('Captcha placeholder')).toBeInTheDocument();
  expect(checkRunning()).not.toBeInTheDocument();
  expect(request).not.toHaveBeenCalled();
});

it('gets another token once the last one is used', async () => {
  // Given a form holding a token
  const onToken = vi.fn();
  const { rerender } = render(<Captcha token="used" onToken={onToken} />);

  // When the form uses it up
  rerender(<Captcha token={undefined} onToken={onToken} />);

  // Then it hands over another
  expect(screen.queryByText('Captcha placeholder')).not.toBeInTheDocument();
  await vi.waitFor(() => expect(onToken).toHaveBeenCalledOnce());
});

it('checks again when asked to after failing', async () => {
  // Given a check that failed
  const onToken = vi.fn();
  mockRequest().mockRejectedValueOnce(new Error('Failed'));
  render(<Captcha token={undefined} onToken={onToken} />);
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Security check failed',
  );
  expect(checkRunning()).not.toBeInTheDocument();
  expect(onToken).not.toHaveBeenCalled();

  // When they try again
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

  // Then it checks again, keeping keyboard focus on the captcha
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(checkRunning()!.parentElement).toHaveFocus();
  await vi.waitFor(() => expect(onToken).toHaveBeenCalledOnce());
});

it('drops a token that arrives after it has gone', async () => {
  // Given a check still running
  const onToken = vi.fn();
  const { unmount } = render(<Captcha token={undefined} onToken={onToken} />);

  // When the captcha goes before the check passes
  unmount();
  await act(async () => {});

  // Then the token is dropped
  expect(onToken).not.toHaveBeenCalled();
});
