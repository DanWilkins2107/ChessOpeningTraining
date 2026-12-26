import { act, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { DEFAULT_SCRIPT_ID } from '@marsidev/react-turnstile';
import { afterEach, expect, it, vi } from 'vitest';
import { holdCaptcha, passCaptchaWith } from '../../tests-shared/captchaChecks';
import { fakeCloudflare } from '../../../tests/fakeCloudflare';
import { Captcha } from './Captcha';

afterEach(() => {
  vi.restoreAllMocks();
});

const checkLoading = () =>
  screen.queryByRole('status', { name: 'Loading security check' });

const captchaScript = () => document.getElementById(DEFAULT_SCRIPT_ID);

/** Holds the token as the auth forms do, dropping it on submit. */
function Form() {
  const [token, setToken] = useState<string>();
  return (
    <>
      <Captcha token={token} onToken={setToken} />
      <output aria-label="Token">{token}</output>
      <button onClick={() => setToken(undefined)}>Submit</button>
    </>
  );
}

const heldToken = () => screen.getByRole('status', { name: 'Token' });

const holds = (token: string) =>
  vi.waitFor(() => expect(heldToken()).toHaveTextContent(token));

it('hands over a token once the check passes', async () => {
  // Given a form with no token

  // When the captcha renders
  render(<Form />);

  // Then it hands over a token
  await holds('stub-token');
  expect(checkLoading()).not.toBeInTheDocument();
});

it("shows Cloudflare's widget in place of the loading state while it checks", async () => {
  // Given a check that takes a while
  const check = holdCaptcha();

  // When the widget has loaded
  render(<Form />);
  await vi.waitFor(() => expect(check).toHaveBeenCalledOnce());

  // Then the loading state is gone, with no token yet
  await vi.waitFor(() => expect(checkLoading()).not.toBeInTheDocument());
  expect(heldToken()).toBeEmptyDOMElement();
});

it('gets another token once the last one is used', async () => {
  // Given a form holding a token
  const check = passCaptchaWith('first-token', 'second-token');
  render(<Form />);
  await holds('first-token');

  // When the form uses it up
  fireEvent.click(screen.getByRole('button', { name: 'Submit' }));

  // Then it hands over another, from a single new check
  await holds('second-token');
  expect(check).toHaveBeenCalledTimes(2);
});

it('swaps an expired token for a new one', async () => {
  // Given a form holding a token
  const check = passCaptchaWith('first-token', 'second-token');
  render(<Form />);
  await holds('first-token');

  // When it expires
  act(() => fakeCloudflare.widget!['expired-callback']!('first-token'));

  // Then it is dropped, and a single new check replaces it
  expect(heldToken()).toBeEmptyDOMElement();
  await holds('second-token');
  expect(check).toHaveBeenCalledTimes(2);
});

it('checks again when asked to after failing', async () => {
  // Given a check that failed
  const check = passCaptchaWith().mockRejectedValueOnce(new Error('Failed'));
  render(<Form />);
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Security check failed',
  );
  expect(checkLoading()).not.toBeInTheDocument();
  expect(heldToken()).toBeEmptyDOMElement();

  // When they try again
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

  // Then it checks again, keeping keyboard focus on the captcha
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(document.activeElement).toHaveClass('captcha');
  await holds('stub-token');
  expect(check).toHaveBeenCalledTimes(2);
});

it('drops the token if the widget fails later', async () => {
  // Given a form holding a token
  render(<Form />);
  await holds('stub-token');

  // When the widget fails
  act(() => fakeCloudflare.widget!['error-callback']!('300010'));

  // Then the token is dropped
  expect(screen.getByRole('alert')).toHaveTextContent('Security check failed');
  expect(heldToken()).toBeEmptyDOMElement();
});

it("loads Cloudflare's script again after it fails to load", async () => {
  // Given a page where the script failed to load
  captchaScript()?.remove();
  holdCaptcha();
  render(<Form />);
  const failedScript = captchaScript()!;
  fireEvent.error(failedScript);
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Security check failed',
  );

  // When they try again
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

  // Then the script is requested afresh
  expect(captchaScript()).toBeInTheDocument();
  expect(captchaScript()).not.toBe(failedScript);
});
