import { goToEnd } from '../../shared/goToEnd/goToEnd';
import { goToStart } from './elements/goToStart/goToStart';
import { stepBack } from './elements/stepBack/stepBack';
import { stepForward } from './elements/stepForward/stepForward';

export const KEY_STEPS = new Map([
  ['Home', goToStart],
  ['ArrowLeft', stepBack],
  ['ArrowRight', stepForward],
  ['End', goToEnd],
]);
