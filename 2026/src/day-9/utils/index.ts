export const connections: Record<string, string[]> = {
  "|": ["top", "bottom"],
  "-": ["left", "right"],
  F: ["bottom", "right"],
  "7": ["bottom", "left"],
  L: ["top", "right"],
  J: ["top", "left"],
  "#": [],
};

export const opposite: Record<string, string> = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left",
};

export const directions = {
  top: [-1, 0],
  bottom: [1, 0],
  left: [0, -1],
  right: [0, 1],
};

export const printTimes: Record<string, number> = {
  "|": 2,
  "-": 3,
  F: 5,
  7: 7,
  L: 11,
  J: 13,
};
export type Possibilities = string[][][];

export const possibleTiles = ["|", "-", "F", "7", "L", "J"];

export const initializePossibilities = (board: string[][]): Possibilities => {
  return board.map((row) =>
    row.map((tile) => (tile === "." ? [...possibleTiles] : [tile])),
  );
};
