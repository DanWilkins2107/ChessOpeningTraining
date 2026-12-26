import type { Side } from '../../../../../../shared/Side/Side';

export type MoveTree = {
  name: string;
  side: Side;
  start_fen: string | null;
  folder_id: string | null;
};
