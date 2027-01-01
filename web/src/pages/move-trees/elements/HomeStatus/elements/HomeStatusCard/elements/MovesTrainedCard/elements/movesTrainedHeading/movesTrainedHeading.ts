export function movesTrainedHeading(movesTrainedToday: number) {
  if (movesTrainedToday === 0) return "You've not trained any moves today";
  return `You've trained ${movesTrainedToday} ${movesTrainedToday === 1 ? 'move' : 'moves'} today`;
}
