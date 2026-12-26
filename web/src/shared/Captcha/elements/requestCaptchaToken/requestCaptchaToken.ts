/** Stands in for Cloudflare Turnstile: checks nothing and always passes. */
export const requestCaptchaToken = () => Promise.resolve('stub-token');
