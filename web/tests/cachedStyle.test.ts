import { afterEach, describe, expect, it } from 'vitest';
import { cachedStyle } from './cachedStyle';
import { jsdomStyle } from './jsdomStyle';

// Every element jsdom's default stylesheet gives a display or visibility, and some it doesn't.
const TAGS =
  'a address article aside blockquote button caption col colgroup datalist dd details dialog div dl dt embed fieldset figure footer form h1 header hr img input label li main nav noscript ol option p path pre rp rt ruby script section select slot span summary svg table tbody td template textarea tfoot th thead title tr ul'.split(
    ' ',
  );
const ATTRIBUTE_SETS = [
  {},
  { hidden: '' },
  { hidden: 'until-found' },
  { open: '' },
  { open: '', hidden: '' },
  { type: 'hidden' },
  { type: 'text' },
  { popover: '' },
  { style: 'display: flex' },
  { style: 'visibility: hidden' },
];

const PAGE = `
  <main>
    <p>First</p>
    <p id="target">Text <span>inline <b>nested</b></span></p>
    <section style="visibility: hidden"><i>Hidden</i></section>
    <details><summary>First</summary><summary>Second</summary></details>
    <dialog><button>In a dialog</button></dialog>
    <svg xmlns="http://www.w3.org/2000/svg" hidden><path /></svg>
    <table><tbody><tr><td>Cell</td></tr></tbody></table>
  </main>`;

function find(selector: string) {
  const found = document.querySelector<HTMLElement>(selector);
  if (!found) throw new Error(`No ${selector}`);
  return found;
}

const CHANGES: [string, () => void][] = [
  ['nothing', () => {}],
  ['an inline style added', () => (find('#target').style.display = 'none')],
  ['an inline style removed', () => find('#target').removeAttribute('style')],
  ['an ancestor hidden', () => (document.body.style.visibility = 'hidden')],
  ['an ancestor shown', () => (document.body.style.visibility = '')],
  ['an element hidden', () => (find('#target').hidden = true)],
  ['an element shown', () => (find('#target').hidden = false)],
  ['a row collapsed', () => (find('tr').hidden = true)],
  ['a dialog opened', () => find('dialog').setAttribute('open', '')],
  ['a dialog closed', () => find('dialog').removeAttribute('open')],
  ['a summary removed', () => find('summary').remove()],
  ['an element moved', () => find('section').append(find('#target'))],
  [
    'a stylesheet added',
    () => {
      const sheet = document.createElement('style');
      sheet.textContent = 'p { display: grid } .unseen { visibility: hidden }';
      document.body.append(sheet);
    },
  ],
  ['a class added', () => find('main').classList.add('unseen')],
  ['a stylesheet removed', () => find('style').remove()],
];

function displayAndVisibilityOfEveryElement(
  getStyle: typeof window.getComputedStyle,
) {
  return [...document.querySelectorAll('*')].map((element) => {
    const style = getStyle(element);
    return {
      element: element.outerHTML,
      display: [style.display, style.getPropertyValue('display')],
      visibility: [style.visibility, style.getPropertyValue('visibility')],
    };
  });
}

afterEach(() => {
  document.body.replaceChildren();
});

it('is the getComputedStyle that tests use', () => {
  expect(window.getComputedStyle).toBe(cachedStyle);
});

describe('gives the same display and visibility as jsdom', () => {
  it.each(['visible', 'hidden'])(
    'for every kind of element in a %s parent',
    (visibility) => {
      const parent = document.createElement('div');
      parent.style.visibility = visibility;
      for (const tag of TAGS) {
        for (const attributes of ATTRIBUTE_SETS) {
          const element = document.createElement(tag);
          for (const [name, value] of Object.entries(attributes))
            element.setAttribute(name, value);
          element.append(document.createElement('span'));
          parent.append(element);
        }
      }
      document.body.append(parent);

      expect(displayAndVisibilityOfEveryElement(cachedStyle)).toEqual(
        displayAndVisibilityOfEveryElement(jsdomStyle),
      );
    },
    60_000,
  );

  it('after every kind of change', () => {
    document.body.innerHTML = PAGE;

    for (const [change, apply] of CHANGES) {
      apply();
      expect(displayAndVisibilityOfEveryElement(cachedStyle), change).toEqual(
        displayAndVisibilityOfEveryElement(jsdomStyle),
      );
    }
  });

  it('for an element outside the document', () => {
    const element = document.createElement('p');
    element.hidden = true;

    expect(cachedStyle(element).display).toBe(jsdomStyle(element).display);
  });
});

it('reads every other property from jsdom', () => {
  document.body.style.color = 'red';

  const style = cachedStyle(document.body);

  expect(style.color).toBe(jsdomStyle(document.body).color);
  expect(style.getPropertyValue('color')).toBe(style.color);
  expect(style.item(0)).toBe(jsdomStyle(document.body).item(0));
  document.body.removeAttribute('style');
});
