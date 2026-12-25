import type { RepertoireFolder } from '../../../../shared/RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../../../../shared/RepertoireMoveTree/RepertoireMoveTree';
import { Side } from '../../../../shared/Side/Side';

const folder = (
  name: string,
  parent_id: string | null = null,
): RepertoireFolder => ({ id: name, name, parent_id });

const moveTree = (
  name: string,
  side: Side,
  folder_id: string | null = null,
): RepertoireMoveTree => ({ id: name, name, side, folder_id });

// Stands in until the page reads the user's own repertoire.
export const STUB_FOLDERS = [
  folder('Italian Game'),
  folder('Sicilian Defence'),
  folder('Open Sicilian', 'Sicilian Defence'),
  folder('Gambits'),
];

export const STUB_MOVE_TREES = [
  moveTree('Giuoco Piano', Side.White, 'Italian Game'),
  moveTree('Evans Gambit', Side.White, 'Italian Game'),
  moveTree('Two Knights Defence', Side.White, 'Italian Game'),
  moveTree('Najdorf', Side.Black, 'Open Sicilian'),
  moveTree('Classical', Side.Black, 'Open Sicilian'),
  moveTree('Accelerated Dragon', Side.Black, 'Sicilian Defence'),
  moveTree("King's Gambit", Side.White, 'Gambits'),
  moveTree('Benko Gambit', Side.Black, 'Gambits'),
  moveTree('London System', Side.White),
  moveTree('Caro-Kann Advance', Side.Black),
  moveTree("Queen's Gambit Declined", Side.Black),
];
