import type { RepertoireFolder } from '../../../../../../shared/RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree';

export type Repertoire = {
  folders: RepertoireFolder[];
  move_trees: RepertoireMoveTree[];
};
