const WORDS = {
  ABACUS: "beads on wires, used for counting",
  ABANDON: "to leave something behind for good",
  ABDOMEN: "the part of the body that holds the stomach",
  ABILITY: "the power or skill to do something",
  ABSENT: "not present",
  BALLOON: "it floats when it is filled with helium",
  BRIDGE: "it takes a road across a river",
  CANDLE: "it gives light and gets shorter",
  COMPASS: "it always points north",
  DESERT: "a place with very little rain",
  ENVELOPE: "a letter travels inside it",
  FESTIVAL: "a day or more of celebration",
  GLACIER: "a very slow river of ice",
  HARVEST: "when the crops are gathered",
  ISLAND: "land with water on every side",
  JOURNEY: "going from one place to another",
  KITCHEN: "the room where food is made",
  LANTERN: "a lamp that you can carry",
  MONSOON: "the season of heavy rain",
  NOTEBOOK: "paper pages for writing, or a small computer",
  ORCHARD: "a field of fruit trees",
  PYRAMID: "an old Egyptian building with a pointed top",
  RAINBOW: "it needs sun and rain at the same time",
  THUNDER: "you hear it after the lightning",
};

export const MAX_WRONG = 6; // one for each part of the drawing

export const newGame = (last = "", random = Math.random) => {
  const words = Object.keys(WORDS).filter((word) => word !== last);
  const word = words[Math.floor(random() * words.length)];
  return { word, hint: WORDS[word], guessed: [] };
};

export const wrongLetters = ({ word, guessed }) => guessed.filter((letter) => !word.includes(letter));
export const isWon = ({ word, guessed }) => [...word].every((letter) => guessed.includes(letter));
export const isLost = (game) => wrongLetters(game).length >= MAX_WRONG;

// Letters that were already used, and letters after the end, change nothing
export const guess = (game, letter) =>
  game.guessed.includes(letter) || isWon(game) || isLost(game) ? game : { ...game, guessed: [...game.guessed, letter] };

export const shownWord = ({ word, guessed }) => [...word].map((letter) => (guessed.includes(letter) ? letter : "_"));
