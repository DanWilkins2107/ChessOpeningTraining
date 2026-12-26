import { useEffect, useState } from 'react';
import { Button } from '../Button/Button';
import { Skeleton } from '../Skeleton/Skeleton';
import './Captcha.css';

// PROTOTYPE: stands in for the Cloudflare Turnstile widget. No real check runs.
// Force a state with ?captcha=loading|checking|checkbox|failed.
type CaptchaState = 'loading' | 'checking' | 'checkbox' | 'passed' | 'failed';

const STUB_TOKEN = 'stub-token';
const LOAD_MS = 700;
const CHECK_MS = 900;

// Forcing stops at the first retry, so the next check passes.
const stub = { forcing: true };

const forcedState = () =>
  stub.forcing
    ? new URLSearchParams(window.location.search).get('captcha')
    : null;

type CaptchaProps = {
  onToken: (token: string | undefined) => void;
};

/** Tokens work once: change this component's key after a submit to get a new one. */
export function Captcha({ onToken }: CaptchaProps) {
  const [state, setState] = useState<CaptchaState>('loading');
  const [forced, setForced] = useState(forcedState);

  useEffect(() => {
    onToken(state === 'passed' ? STUB_TOKEN : undefined);
    if (state === forced) return;
    if (state === 'loading') {
      const next = forced === 'failed' ? 'failed' : 'checking';
      const timer = setTimeout(() => setState(next), LOAD_MS);
      return () => clearTimeout(timer);
    }
    if (state === 'checking') {
      const next = forced === 'checkbox' ? 'checkbox' : 'passed';
      const timer = setTimeout(() => setState(next), CHECK_MS);
      return () => clearTimeout(timer);
    }
  }, [state, forced, onToken]);

  if (state === 'loading')
    return (
      <div role="status" aria-label="Loading security check">
        <Skeleton className="captcha-skeleton" />
      </div>
    );

  if (state === 'failed')
    return (
      <div role="alert" className="captcha-failed">
        <p>Security check failed</p>
        <Button
          disabled={false}
          variant="secondary_danger"
          onClick={() => {
            stub.forcing = false;
            setForced(null);
            setState('loading');
          }}
        >
          Try again
        </Button>
      </div>
    );

  return (
    <div className="captcha-widget">
      {state === 'checking' && (
        <>
          <span className="captcha-spinner" />
          <span role="status">Verifying…</span>
        </>
      )}
      {state === 'checkbox' && (
        <label className="captcha-checkbox">
          <input
            type="checkbox"
            onChange={() => {
              stub.forcing = false;
              setForced(null);
              setState('checking');
            }}
          />
          Verify you are human
        </label>
      )}
      {state === 'passed' && (
        <>
          <span className="captcha-tick" aria-hidden="true">
            ✓
          </span>
          <span role="status">Success!</span>
        </>
      )}
      <span className="captcha-brand">
        <strong>CLOUDFLARE</strong>
        <span>Privacy · Help</span>
      </span>
    </div>
  );
}
