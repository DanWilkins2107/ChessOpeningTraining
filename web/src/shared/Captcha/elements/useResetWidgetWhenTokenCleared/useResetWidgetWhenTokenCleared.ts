import { useEffect, useRef } from 'react';
import type { TurnstileInstance } from '@marsidev/react-turnstile';

// Resets the widget when its token is cleared, so that it gives another.
export function useResetWidgetWhenTokenCleared(token: string | undefined) {
  const widget = useRef<TurnstileInstance>(null);
  const passed = useRef(false);

  useEffect(() => {
    if (token !== undefined || !passed.current) return;
    passed.current = false;
    widget.current?.reset();
  }, [token]);

  const markPassed = () => {
    passed.current = true;
  };

  return { widget, markPassed };
}
