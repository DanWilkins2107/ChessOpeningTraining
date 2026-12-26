import { useEffect, useRef, useState } from 'react';
import { Button } from '../Button/Button';
import { Skeleton } from '../Skeleton/Skeleton';
import { requestCaptchaToken } from './elements/requestCaptchaToken/requestCaptchaToken';
import './Captcha.css';

type CaptchaProps = {
  /** Works for one request: set it to undefined after a submit to get another. */
  token: string | undefined;
  onToken: (token: string) => void;
};

export function Captcha({ token, onToken }: CaptchaProps) {
  const box = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const checking = token === undefined && !failed;

  useEffect(() => {
    if (!checking) return;
    let current = true;
    requestCaptchaToken().then(
      (newToken) => current && onToken(newToken),
      () => current && setFailed(true),
    );
    return () => {
      current = false;
    };
  }, [checking, onToken]);

  function retry() {
    // The button is about to go, which would drop keyboard focus to the body.
    box.current!.focus();
    setFailed(false);
  }

  return (
    <div ref={box} tabIndex={-1} className="captcha">
      {checking && (
        <div role="status" aria-label="Loading security check">
          <Skeleton className="captcha-loading" />
        </div>
      )}
      {failed && (
        <div role="alert" className="captcha-failed">
          <p>Security check failed</p>
          <Button disabled={false} variant="secondary_danger" onClick={retry}>
            Try again
          </Button>
        </div>
      )}
      {token !== undefined && (
        <div className="captcha-passed">
          <span className="captcha-tick" aria-hidden="true">
            ✓
          </span>
          <p>Success!</p>
          <p className="captcha-brand">
            <strong>CLOUDFLARE</strong>
            <span>Privacy · Help</span>
          </p>
        </div>
      )}
    </div>
  );
}
