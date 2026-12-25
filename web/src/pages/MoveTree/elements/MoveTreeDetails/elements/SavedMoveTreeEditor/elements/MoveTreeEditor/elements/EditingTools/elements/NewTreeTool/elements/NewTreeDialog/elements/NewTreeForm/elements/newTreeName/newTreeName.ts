import { NAME_MAX_LENGTH } from '../../../../../../../../../../../../../../../../../../shared/nameMaxLength/nameMaxLength.constants';

export function newTreeName(treeName: string, moveName: string): string {
  const ending = `: ${moveName}`;
  return treeName.slice(0, NAME_MAX_LENGTH - ending.length) + ending;
}
