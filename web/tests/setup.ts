import '@testing-library/jest-dom/vitest';

// jsdom doesn't lay pages out, so it has no scrollIntoView.
Element.prototype.scrollIntoView = () => {};
