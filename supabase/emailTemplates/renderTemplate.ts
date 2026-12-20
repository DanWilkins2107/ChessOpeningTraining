const CONTENT_SLOT = '<!-- insert content here -->';

export function renderTemplate(layout: string, body: string): string {
  const [before, after, ...extra] = layout.split(CONTENT_SLOT);
  if (after === undefined || extra.length > 0) {
    throw new Error(`The layout must contain ${CONTENT_SLOT} exactly once`);
  }
  return before + body.trimEnd() + after;
}
