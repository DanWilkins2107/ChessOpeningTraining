import { TREE_ROWS_SELECTOR } from './treeRows.constants';

export const treeRows = () => [
  ...document.querySelectorAll<HTMLElement>(TREE_ROWS_SELECTOR),
];
