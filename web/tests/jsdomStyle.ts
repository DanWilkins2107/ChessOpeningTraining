/** jsdom's own getComputedStyle, which matches every style rule again after each DOM change. */
export const jsdomStyle = window.getComputedStyle.bind(window);
