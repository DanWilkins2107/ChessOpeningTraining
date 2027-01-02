// The captcha is Cloudflare's iframe, so presses in it can't be seen from here.
export function captchaFocused() {
  return Boolean(document.activeElement?.closest('.captcha'));
}
