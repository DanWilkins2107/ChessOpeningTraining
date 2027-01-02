import { SCENES } from '../scenes/scenes.constants';

export const lastStep = (scene: number) => SCENES[scene].frames.length - 1;
