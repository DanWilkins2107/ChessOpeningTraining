import { Side } from '../../../shared/Side/Side';
import type { RepertoireFolder } from '../../repertoire/elements/RepertoireList/shared/RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../../repertoire/elements/RepertoireList/shared/RepertoireMoveTree/RepertoireMoveTree';

const folder = (
  name: string,
  parent_id: string | null = null,
): RepertoireFolder => ({
  id: name,
  name,
  parent_id,
});

const tree = (
  name: string,
  side: Side,
  folder_id: string | null,
): RepertoireMoveTree => ({ id: name, name, side, folder_id });

// Stub data until the page reads the user's real repertoire.
export const STUB_FOLDERS = [
  folder('Italian Game'),
  folder('Sicilian Defence'),
  folder('Open Sicilian', 'Sicilian Defence'),
  folder('Gambits'),
];

export const STUB_TREES = [
  tree('Giuoco Piano', Side.White, 'Italian Game'),
  tree('Evans Gambit', Side.White, 'Italian Game'),
  tree('Two Knights Defence', Side.White, 'Italian Game'),
  tree('Najdorf', Side.Black, 'Open Sicilian'),
  tree('Classical', Side.Black, 'Open Sicilian'),
  tree('Accelerated Dragon', Side.Black, 'Sicilian Defence'),
  tree("King's Gambit", Side.White, 'Gambits'),
  tree('Benko Gambit', Side.Black, 'Gambits'),
  tree('London System', Side.White, null),
  tree('Caro-Kann Advance', Side.Black, null),
  tree("Queen's Gambit Declined", Side.Black, null),
];
