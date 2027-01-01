export const shownFen = (fen: string, promoting?: { shown: string }) =>
  promoting?.shown ?? fen;
