import { jsdomStyle } from './jsdomStyle';

type Answers = Pick<CSSStyleDeclaration, 'display' | 'visibility'>;

const answersByKey = new Map<string, Answers>();

/**
 * getComputedStyle, remembering jsdom's answers for display and visibility.
 * Testing Library's role queries ask for both on every element they look at.
 */
export function cachedStyle(element: Element, pseudoElement?: string | null) {
  if (pseudoElement || !element.isConnected)
    return jsdomStyle(element, pseudoElement);

  const answers = answersFor(element);
  const read = (name: string) =>
    name === 'display' || name === 'visibility'
      ? answers[name]
      : jsdomStyle(element).getPropertyValue(name);

  // as-reason: the proxy below reads everything missing here from jsdom's style.
  const known = { ...answers, getPropertyValue: read } as CSSStyleDeclaration;

  return new Proxy(known, {
    get(target, name) {
      if (Object.hasOwn(target, name)) return Reflect.get(target, name);
      const style = jsdomStyle(element);
      const value: unknown = Reflect.get(style, name);
      return typeof value === 'function' ? value.bind(style) : value;
    },
  });
}

function answersFor(element: Element): Answers {
  if (needsJsdom(element)) return askJsdom(element);

  const parent = element.parentElement;
  // All that jsdom's default display and visibility rules look at.
  const key = JSON.stringify([
    element.namespaceURI,
    element.localName,
    element.getAttribute('hidden'),
    element.getAttribute('open'),
    element.getAttribute('type'),
    parent && answersFor(parent).visibility,
  ]);

  const known = answersByKey.get(key) ?? askJsdom(element);
  answersByKey.set(key, known);
  return known;
}

/** Whether stylesheets, inline styles, position or popover state could change the answers. */
function needsJsdom(element: Element) {
  return (
    element.ownerDocument.styleSheets.length > 0 ||
    element.localName === 'summary' ||
    element.hasAttribute('popover') ||
    /display|visibility/i.test(element.getAttribute('style') ?? '')
  );
}

function askJsdom(element: Element): Answers {
  const { display, visibility } = jsdomStyle(element);
  return { display, visibility };
}
