import type { RepertoireFolder } from '../RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../RepertoireMoveTree/RepertoireMoveTree';

export type Repertoire = {
  folders: RepertoireFolder[];
  move_trees: RepertoireMoveTree[];
};
