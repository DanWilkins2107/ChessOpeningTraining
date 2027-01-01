type Choice = { chosen: boolean; storedValue: boolean };

export type SaveState =
  | { status: 'untouched'; chosen?: undefined }
  // 'unchanged' is a choice undone before it was sent.
  | (Choice & { status: 'waiting' | 'unchanged' | 'saved' | 'failed' })
  | (Choice & { status: 'saving'; valueBeingSent: boolean });
