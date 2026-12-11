import { connections, directions, opposite, printTimes } from "./index";

export const getInitialPossibilities = (tile: string) => {
  if (tile === ".") {
    return ["|", "-", "F", "7", "L", "J"];
  }

  return [tile];
};

export const deduceTiles = (data: string[][]) => {
  const rows = data.length;
  const cols = data[0].length;

  const possibilities = data.map((row) =>
    row.map((tile) => getInitialPossibilities(tile)),
  );

  let changed = true;

  while (changed) {
    changed = false;

    for (let x = 0; x < rows; x++) {
      for (let y = 0; y < cols; y++) {
        const current = possibilities[x][y];

        const validTiles = current.filter((tile) => {
          return Object.entries(directions).every(([direction, [dx, dy]]) => {
            const nx = x + dx;
            const ny = y + dy;

            const hasConnection = connections[tile].includes(direction);

            if (nx < 0 || nx >= rows || ny < 0 || ny >= cols) {
              return !hasConnection;
            }

            const neighbors = possibilities[nx][ny];

            return neighbors.some((neighbor) => {
              const neighborHasConnection = connections[neighbor].includes(
                opposite[direction],
              );

              return hasConnection === neighborHasConnection;
            });
          });
        });

        if (validTiles.length !== current.length) {
          possibilities[x][y] = validTiles;
          changed = true;
        }
      }
    }
  }

  return possibilities.map((row) =>
    row.map((tiles) => (tiles.length === 1 ? tiles[0] : ".")),
  );
};

export const calculatePrintTime = (
  tile: string,
  row: number,
  col: number,
): number => {
  const baseTime = printTimes[tile];

  if (!baseTime) return 0;

  const positionFactor = 1 + row + col * 1000;

  return baseTime * positionFactor;
};
