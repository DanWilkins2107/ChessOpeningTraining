import { useEffect, useState } from 'react';

// The input's own Show button counts as part of the field.
function newPasswordFocused() {
  return Boolean(
    document.activeElement?.parentElement?.querySelector(
      ':scope > input[autocomplete="new-password"]',
    ),
  );
}

// The captcha is Cloudflare's iframe, so presses in it can't be seen from here.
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
      // Moving the captcha while it's being pressed would make the press miss.
      if (!pressed && !captchaFocused()) setFocused(newPasswordFocused());
    }

    // An iframe taking the focus only shows as the active element after this.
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

    // Focus moves as a press starts. Waiting for its end keeps the form still,
    // so the click lands on what was pressed. A tap only moves focus on the
    // mousedown that follows its pointerup, so mouse events count too.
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
