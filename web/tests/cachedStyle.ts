import { jsdomStyle } from './jsdomStyle';

type DisplayAndVisibility = Pick<CSSStyleDeclaration, 'display' | 'visibility'>;

const displayAndVisibilityByKey = new Map<string, DisplayAndVisibility>();

/**
 * getComputedStyle, remembering jsdom's answers for display and visibility.
 * Testing Library's role queries ask for both on every element they look at.
 */
export function cachedStyle(element: Element, pseudoElement?: string | null) {
  if (pseudoElement || !element.isConnected)
    return jsdomStyle(element, pseudoElement);

  const displayAndVisibility = displayAndVisibilityOf(element);
  const getPropertyValue = (name: string) =>
    name === 'display' || name === 'visibility'
      ? displayAndVisibility[name]
      : jsdomStyle(element).getPropertyValue(name);

  // as-reason: the proxy below reads everything missing here from jsdom's style.
  const styleWithoutJsdom = {
    ...displayAndVisibility,
    getPropertyValue,
  } as CSSStyleDeclaration;

  return new Proxy(styleWithoutJsdom, {
    get(target, name) {
      if (Object.hasOwn(target, name)) return Reflect.get(target, name);
      const style = jsdomStyle(element);
      const value: unknown = Reflect.get(style, name);
      return typeof value === 'function' ? value.bind(style) : value;
    },
  });
}

function displayAndVisibilityOf(element: Element): DisplayAndVisibility {
  if (needsJsdom(element)) return askJsdomForDisplayAndVisibility(element);

  const parent = element.parentElement;
  // All that jsdom's default display and visibility rules look at.
  const key = JSON.stringify([
    element.namespaceURI,
    element.localName,
    element.getAttribute('hidden'),
    element.getAttribute('open'),
    element.getAttribute('type'),
    parent && displayAndVisibilityOf(parent).visibility,
  ]);

  const cachedOrFromJsdom =
    displayAndVisibilityByKey.get(key) ??
    askJsdomForDisplayAndVisibility(element);
  displayAndVisibilityByKey.set(key, cachedOrFromJsdom);
  return cachedOrFromJsdom;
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

function askJsdomForDisplayAndVisibility(
  element: Element,
): DisplayAndVisibility {
  const { display, visibility } = jsdomStyle(element);
  return { display, visibility };
}
