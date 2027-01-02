// Shared by loading and saving, so a load can wait for saves still on their way.
export const todaysTestKey = (userId: string, day: string) => [
  'todays_test',
  userId,
  day,
];
