type TurnstileApi = NonNullable<Window['turnstile']>;
type WidgetOptions = NonNullable<Parameters<TurnstileApi['render']>[1]>;

/** Stands in for Cloudflare's captcha script, which jsdom doesn't load. */
export const fakeCloudflare = {
  check: () => Promise.resolve('stub-token'),
  // as-reason: no widget shows until the first render sets it.
  widget: undefined as WidgetOptions | undefined,
  turnstile: {
    render: (_container, options) => {
      fakeCloudflare.widget = options;
      runCheck();
      return 'widget';
    },
    reset: () => runCheck(),
    remove: () => {
      fakeCloudflare.widget = undefined;
    },
    ready: (callback) => callback(),
    execute: () => {},
    getResponse: () => undefined,
    isExpired: () => false,
  } satisfies TurnstileApi,
};

function runCheck() {
  const checked = fakeCloudflare.widget;
  const ifStillShown = (report: () => void) =>
    fakeCloudflare.widget === checked && report();
  fakeCloudflare.check().then(
    (token) => ifStillShown(() => checked?.callback?.(token)),
    () => ifStillShown(() => checked?.['error-callback']?.('300010')),
  );
}
