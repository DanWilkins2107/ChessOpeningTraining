import { NAME_MAX_LENGTH } from '../../../../../../../../../../../../../../shared/nameMaxLength/nameMaxLength.constants';

// "Italian Game: 3. Bc4", shortening the tree's name if that would be too long.
export function newTreeName(treeName: string, moveName: string): string {
  const ending = `: ${moveName}`;
  return treeName.slice(0, NAME_MAX_LENGTH - ending.length) + ending;
}
