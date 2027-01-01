import type { Pattern } from '../../../../../../../pattern/pattern';

export const moveCount = ({ positions }: Pattern) => positions.length - 1;
