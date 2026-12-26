import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { passCaptchaWith } from '../../../../../tests-shared/captchaChecks';
import { createTestUser } from '../../../../../tests-shared/testUser';
import { supabase } from '../../../../../supabase';
import { CheckEmail } from './CheckEmail';

afterEach(() => {
  vi.restoreAllMocks();
});

const resendButton = () => screen.getByRole('button', { name: 'Resend email' });

const canResend = () => vi.waitFor(() => expect(resendButton()).toBeEnabled());

it('shows the email the link was sent to', async () => {
  // Given an email that was signed up
  const signedUp = await createTestUser({ emailConfirmed: false });
  const { email } = signedUp.credentials;

  // When the page renders
  render(<CheckEmail email={email} />);

  // Then it names that email
  expect(screen.getByText(email, { exact: false })).toBeInTheDocument();
});

it('resends the link back to this site', async () => {
  // Given the check email page for an unconfirmed account
  const signedUp = await createTestUser({ emailConfirmed: false });
  const { email } = signedUp.credentials;
  render(<CheckEmail email={email} />);
  await canResend();
  // mock-reason: the redirect is the assertion, and the test stack only honours
  // redirects on its allow list, which the test origin is not on, so the email
  // cannot show it. The spy still calls the real client.
  const resend = vi.spyOn(supabase.auth, 'resend');

  // When they resend
  fireEvent.click(resendButton());

  // Then it says it was sent again, with the link returning to this site
  expect(await screen.findByText('Sent again')).toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(resend).toHaveBeenCalledWith({
    type: 'signup',
    email,
    options: {
      captchaToken: 'stub-token',
      emailRedirectTo: window.location.origin,
    },
  });
});

it('disables the button until the resend finishes', async () => {
  // Given the check email page
  const pending = await createTestUser({ emailConfirmed: false });
  render(<CheckEmail email={pending.credentials.email} />);
  await canResend();

  // When the form is submitted
  const submitted = fireEvent.submit(resendButton().closest('form')!);

  // Then the browser's own submission is cancelled, and the button is disabled
  // until the resend finishes
  expect(submitted).toBe(false);
  expect(resendButton()).toBeDisabled();
  await screen.findByText('Sent again');
  await canResend();
});

it('asks them to retry when the resend fails', async () => {
  // Given the check email page, and a server that fails the resend
  const pending = await createTestUser({ emailConfirmed: false });
  render(<CheckEmail email={pending.credentials.email} />);
  await canResend();
  const realFetch = window.fetch;
  // mock-reason: the local auth server cannot be made to fail a resend on
  // demand. Only the resend request is failed; everything else is real.
  vi.spyOn(window, 'fetch').mockImplementation((input, init) =>
    String(input).includes('/resend')
      ? Promise.resolve(Response.json({ msg: 'Failed' }, { status: 500 }))
      : realFetch(input, init),
  );

  // When they resend
  fireEvent.click(resendButton());

  // Then they are asked to try again
  expect(await screen.findByRole('alert')).toHaveTextContent(
    "Couldn't resend, try again",
  );
  expect(screen.queryByText('Sent again')).not.toBeInTheDocument();
});

it('sends a new captcha token with each resend', async () => {
  // Given a visitor who has already resent once
  passCaptchaWith('first-token', 'second-token');
  const signedUp = await createTestUser({ emailConfirmed: false });
  render(<CheckEmail email={signedUp.credentials.email} />);
  await canResend();
  // mock-reason: the test stack does not check captcha tokens, so only the call
  // shows them. The spy still calls the real client.
  const resend = vi.spyOn(supabase.auth, 'resend');
  fireEvent.click(resendButton());
  await canResend();

  // When they resend again
  fireEvent.click(resendButton());

  // Then each resend sent its own token
  expect(
    resend.mock.calls.map(([{ options }]) => options?.captchaToken),
  ).toEqual(['first-token', 'second-token']);
  await vi.waitFor(() => expect(resend).toHaveResolvedTimes(2));
});
