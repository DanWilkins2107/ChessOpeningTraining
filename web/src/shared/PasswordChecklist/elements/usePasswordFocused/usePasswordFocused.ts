import { useEffect, useState } from 'react';

function newPasswordFocused() {
  return Boolean(
    document.activeElement?.parentElement?.querySelector(
      ':scope > input[autocomplete="new-password"]',
    ),
  );
}

function captchaFocused() {
  return Boolean(document.activeElement?.closest('.captcha'));
}

export function usePasswordFocused() {
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const listeners = new AbortController();
    const options = { capture: true, signal: listeners.signal };
    let pressed = false;

    function update() {
      if (!pressed && !captchaFocused()) setFocused(newPasswordFocused());
    }

    function updateOnceMoved() {
      setTimeout(update);
    }

    function press() {
      pressed = true;
    }

    function release() {
      pressed = false;
      update();
    }

    document.addEventListener('pointerdown', press, options);
    document.addEventListener('pointerup', release, options);
    document.addEventListener('pointercancel', release, options);
    document.addEventListener('mousedown', press, options);
    document.addEventListener('mouseup', release, options);
    document.addEventListener('focusin', update, options);
    document.addEventListener('focusout', updateOnceMoved, options);
    return () => listeners.abort();
  }, []);

  return focused;
}
