import type { Side } from '../../../../elements/Side/Side';

export type RepertoireMoveTree = {
  id: string;
  name: string;
  side: Side;
  folder_id: string | null;
};
