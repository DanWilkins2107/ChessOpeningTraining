import type { Side } from '../Side/Side';

export type RepertoireMoveTree = {
  id: string;
  name: string;
  side: Side;
  folder_id: string | null;
};
