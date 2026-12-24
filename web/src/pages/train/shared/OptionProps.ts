export type OptionProps = {
  movesToday: number;
  // Of DAILY_TEST_LINES. The current step is linesDone + 1 until it's done.
  linesDone: number;
  // Today's score, once the test is done.
  todayScore: number | null;
};
