export type Game = {
  /** Stable id used for progress tracking in localStorage. Never change once set. */
  id: string;
  name: string;
  /** Short description shown on the card. */
  blurb: string;
  /** Official external URL the card links to. */
  url: string;
  /** Category id this game appears under (see CATEGORIES). */
  category: string;
  /**
   * Optional preview image URL. If omitted, the card fetches the page's
   * Open Graph image via /api/preview. Set this to override, or for sites
   * that don't expose og:image.
   */
  image?: string;
};

export type Category = {
  id: string;
  name: string;
  /** Accent color for the section heading and card top border. */
  color: string;
};

/**
 * Edit this list to personalize the hub.
 * To add a game: copy a block, give it a unique `id`, set `category` to one
 * of the ids in CATEGORIES, and use the game's OFFICIAL url.
 */
export const CATEGORIES: Category[] = [
  { id: "word", name: "Word", color: "#6aaa64" },
  { id: "geo", name: "Geography", color: "#2a9d8f" },
  { id: "trivia", name: "Trivia & Guessing", color: "#c9731d" },
  { id: "visual", name: "Visual & Brand", color: "#7c5cc4" },
  { id: "logic", name: "Logic", color: "#5a7fb5" },
];

export const GAMES: Game[] = [
  // --- Word ---
  {
    id: "wordle",
    name: "Wordle",
    blurb: "Guess the five-letter word in six tries.",
    url: "https://www.nytimes.com/games/wordle/",
    category: "word",
  },
  {
    id: "connections",
    name: "Connections",
    blurb: "Sort sixteen words into four hidden groups.",
    url: "https://www.nytimes.com/games/connections",
    category: "word",
  },
  {
    id: "strands",
    name: "Strands",
    blurb: "Find themed words hidden in a letter grid, plus the spangram.",
    url: "https://www.nytimes.com/games/strands",
    category: "word",
  },
  {
    id: "mini-crossword",
    name: "Mini Crossword",
    blurb: "A bite-sized crossword you can finish in a minute.",
    url: "https://minicrossword.com/",
    category: "word",
  },
  {
    id: "wapo-crossword",
    name: "WaPo Crossword",
    blurb: "The Washington Post's daily crossword.",
    url: "https://www.washingtonpost.com/games/crossword/",
    category: "word",
  },
  {
    id: "minute-cryptic",
    name: "MinuteCryptic",
    blurb: "One cryptic clue a day, with hints if you get stuck.",
    url: "https://www.minutecryptic.com/",
    category: "word",
  },
  {
    id: "poople",
    name: "Poople",
    blurb: "Word ladder: change one letter at a time to reach the goal.",
    url: "https://poople.io/",
    category: "word",
  },
  {
    id: "contextle",
    name: "Contextle",
    blurb: "Find the secret word using only semantic closeness.",
    url: "https://contextle.online/",
    category: "word",
  },

  // --- Geography ---
  {
    id: "globle",
    name: "Globle",
    blurb: "Guess the mystery country; warmer means closer.",
    url: "https://globle-game.com/",
    category: "geo",
  },
  {
    id: "flagle",
    name: "Flagle",
    blurb: "Name the country from its gradually revealed flag.",
    url: "https://www.flagle.io/",
    category: "geo",
  },
  {
    id: "travle",
    name: "Travle",
    blurb: "Connect two countries through the fewest neighbors.",
    url: "https://travle.earth/",
    category: "geo",
  },
  {
    id: "ethnoguessr",
    name: "EthnoGuessr",
    blurb: "Guess where a face is most commonly from.",
    url: "https://hbd.gg/",
    category: "geo",
  },

  // --- Trivia & Guessing ---
  {
    id: "krillion",
    name: "Krillion",
    blurb: "Name the rarest right answer — niche beats obvious.",
    url: "https://krillion.io/",
    category: "trivia",
  },
  {
    id: "size-it-up",
    name: "Size It Up",
    blurb: "Guess how big things really are.",
    url: "https://magnitudle.com/size-it-up",
    category: "trivia",
  },
  {
    id: "pricepoint",
    name: "PricePoint",
    blurb: "Guess the price of the day's mystery item.",
    url: "https://pricepoint.gg/",
    category: "trivia",
  },
  {
    id: "metazooa",
    name: "Metazooa",
    blurb: "Guess the mystery animal via the tree of life.",
    url: "https://metazooa.com/",
    category: "trivia",
  },

  // --- Visual & Brand ---
  {
    id: "brandle",
    name: "Brandle",
    blurb: "Identify the brand from its logo.",
    url: "https://www.brandle.today/",
    category: "visual",
  },

  // --- Logic ---
  {
    id: "chess-daily",
    name: "Chess Daily Puzzle",
    blurb: "Solve today's tactic from a real game position.",
    url: "https://www.chess.com/es/daily",
    // chess.com doesn't expose an og:image on this page, so set one manually.
    image: "https://www.chess.com/bundles/web/images/offline-play/standardboard.1d6f9426.png",
    category: "logic",
  },
];
