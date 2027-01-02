import { RATING_LEVELS } from '../../../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';

// The landing page passes the level it asked for as `rating`.
export const levelIn = (params: URLSearchParams) =>
  [params.get('level'), params.get('rating')]
    .map((asked) => RATING_LEVELS.find((known) => known === asked))
    .find((known) => known !== undefined);
