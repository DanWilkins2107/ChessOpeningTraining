import {
  ENDGAMES,
  OPENINGS,
} from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';

export const TREES_WITH_KIND = [
  ...OPENINGS.map((tree) => ({ kind: 'Opening', tree })),
  ...ENDGAMES.map((tree) => ({ kind: 'Endgame', tree })),
];
