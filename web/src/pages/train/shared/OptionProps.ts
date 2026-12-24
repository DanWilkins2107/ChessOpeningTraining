// Both histories cover the last 7 days, oldest first, ending today.
export type OptionProps = {
  moves: number[];
  // null: no test finished that day (or today's isn't finished yet).
  scores: (number | null)[];
  // Of DAILY_TEST_LINES. The current step is linesDone + 1 until it's done.
  linesDone: number;
  // Today's score, once the test is done.
  todayScore: number | null;
};
