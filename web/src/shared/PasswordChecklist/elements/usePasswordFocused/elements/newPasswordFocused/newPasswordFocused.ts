// The input's own Show button counts as part of the field.
export function newPasswordFocused() {
  return Boolean(
    document.activeElement?.parentElement?.querySelector(
      ':scope > input[autocomplete="new-password"]',
    ),
  );
}
