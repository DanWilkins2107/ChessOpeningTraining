import { useEffect, useRef, useState } from 'react';
import { DEFAULT_SCRIPT_ID, Turnstile } from '@marsidev/react-turnstile';
import type { TurnstileInstance } from '@marsidev/react-turnstile';
import { Button } from '../Button/Button';
import { Skeleton } from '../Skeleton/Skeleton';
import { CAPTCHA_OPTIONS, CAPTCHA_SITE_KEY } from './Captcha.constants';
import './Captcha.css';

type CaptchaProps = {
  /** Works for one request: set it to undefined after a submit to get another. */
  token: string | undefined;
  /** Given undefined when the token stops working. */
  onToken: (token: string | undefined) => void;
};

export function Captcha({ token, onToken }: CaptchaProps) {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<TurnstileInstance>(null);
  const passed = useRef(false);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'failed'>(
    'loading',
  );

  useEffect(() => {
    if (token !== undefined || !passed.current) return;
    passed.current = false;
    widget.current?.reset();
  }, [token]);

  function pass(newToken: string) {
    passed.current = true;
    onToken(newToken);
  }

  function fail() {
    onToken(undefined);
    setStatus('failed');
  }

  function failToLoad() {
    // The widget won't load the script again while the failed one is there.
    document.getElementById(DEFAULT_SCRIPT_ID)!.remove();
    fail();
  }

  function retry() {
    // The button is about to go, which would drop keyboard focus to the body.
    box.current!.focus();
    setStatus('loading');
  }

  return (
    <div ref={box} tabIndex={-1} className="captcha">
      {status === 'loading' && (
        <div role="status" aria-label="Loading security check" />
      )}
      {status === 'failed' ? (
        <div role="alert" className="captcha-failed">
          <p>Security check failed</p>
          <Button disabled={false} variant="secondary_danger" onClick={retry}>
            Try again
          </Button>
        </div>
      ) : (
        <>
          <Skeleton className="captcha-backdrop" />
          <Turnstile
            ref={widget}
            siteKey={CAPTCHA_SITE_KEY}
            options={CAPTCHA_OPTIONS}
            scriptOptions={{ onError: failToLoad }}
            onWidgetLoad={() => setStatus('loaded')}
            onSuccess={pass}
            onExpire={() => onToken(undefined)}
            onError={fail}
            onUnsupported={fail}
          />
        </>
      )}
    </div>
  );
}
