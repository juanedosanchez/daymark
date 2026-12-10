export type TrueFalse = { statement: string; answer: boolean };

/**
 * Fallback statements for the true/false widget, used when the Open Trivia DB
 * API is unavailable (see /api/trueorfalse). Add as many as you like.
 */
export const TRUE_FALSE: TrueFalse[] = [
  {
    statement:
      "The Empire State Building is struck by lightning about 20 times a year.",
    answer: true,
  },
  {
    statement: "A clownfish stays the sex it was born as for its whole life.",
    answer: false,
  },
  {
    statement: "Honey found in ancient tombs can still be edible today.",
    answer: true,
  },
  {
    statement: "The Great Wall of China is visible from space with the naked eye.",
    answer: false,
  },
  {
    statement: "Octopuses have three hearts.",
    answer: true,
  },
  {
    statement: "Bananas grow on trees.",
    answer: false,
  },
  {
    statement: "A day on Venus is longer than its year.",
    answer: true,
  },
];

