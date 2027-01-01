export type SaveEvent =
  | { type: 'chose'; value: boolean; loaded: boolean }
  | { type: 'waited' }
  | { type: 'stored' }
  | { type: 'refused' };
