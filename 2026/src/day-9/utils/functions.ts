import {
  connections,
  directions,
  opposite,
  Possibilities,
  printTimes,
} from "./index";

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

export const isSingleLoop = (data: string[][]): boolean => {
  const rows = data.length;
  const cols = data[0].length;

  const visited = new Set<string>();

  const dfs = (x: number, y: number) => {
    const key = `${x},${y}`;

    if (visited.has(key)) return;

    visited.add(key);

    for (const [direction, [dx, dy]] of Object.entries(directions)) {
      if (!connections[data[x][y]].includes(direction)) continue;

      const nx = x + dx;
      const ny = y + dy;

      if (nx < 0 || nx >= rows || ny < 0 || ny >= cols) continue;

      if (connections[data[nx][ny]].includes(opposite[direction])) {
        dfs(nx, ny);
      }
    }
  };

  // Find the first trace.
  let start: [number, number] | undefined;

  for (let x = 0; x < rows; x++) {
    for (let y = 0; y < cols; y++) {
      if (data[x][y] !== "#") {
        start = [x, y];
        break;
      }
    }

    if (start) break;
  }

  if (!start) return false;

  dfs(start[0], start[1]);

  // Every trace must belong to the same connected component.
  const totalTraces = data.flat().filter((tile) => tile !== "#").length;

  return visited.size === totalTraces;
};

export const cloneBoard = (board: Possibilities): Possibilities => {
  return board.map((row) => row.map((tiles) => [...tiles]));
};

export const propagate = (input: Possibilities): Possibilities | null => {
  const possibilities = cloneBoard(input);

  let changed = true;

  while (changed) {
    changed = false;

    for (let x = 0; x < possibilities.length; x++) {
      for (let y = 0; y < possibilities[x].length; y++) {
        const current = possibilities[x][y];

        const validTiles = current.filter((tile) => {
          return Object.entries(directions).every(([direction, [dx, dy]]) => {
            const nx = x + dx;
            const ny = y + dy;

            const hasConnection = connections[tile].includes(direction);

            // Outside the board
            if (
              nx < 0 ||
              nx >= possibilities.length ||
              ny < 0 ||
              ny >= possibilities[nx].length
            ) {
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

        if (validTiles.length === 0) {
          return null;
        }

        if (validTiles.length !== current.length) {
          possibilities[x][y] = validTiles;
          changed = true;
        }
      }
    }
  }

  return possibilities;
};

export const canFormSingleLoop = (possibilities: Possibilities): boolean => {
  const rows = possibilities.length;
  const cols = possibilities[0].length;

  const graph = new Map<string, string[]>();

  // Create graph nodes for every trace.
  for (let x = 0; x < rows; x++) {
    for (let y = 0; y < cols; y++) {
      if (possibilities[x][y][0] === "#") continue;

      graph.set(`${x},${y}`, []);
    }
  }

  // Create edges wherever a connection is still possible.
  for (let x = 0; x < rows; x++) {
    for (let y = 0; y < cols; y++) {
      if (possibilities[x][y][0] === "#") continue;

      for (const [direction, [dx, dy]] of Object.entries(directions)) {
        const nx = x + dx;
        const ny = y + dy;

        if (
          nx < 0 ||
          nx >= rows ||
          ny < 0 ||
          ny >= cols ||
          possibilities[nx][ny][0] === "#"
        ) {
          continue;
        }

        const canConnect = possibilities[x][y].some(
          (tile) =>
            connections[tile].includes(direction) &&
            possibilities[nx][ny].some((neighbor) =>
              connections[neighbor].includes(opposite[direction]),
            ),
        );

        if (canConnect) {
          graph.get(`${x},${y}`)!.push(`${nx},${ny}`);
        }
      }
    }
  }

  // Find all nodes reachable from the first trace.
  const start = graph.keys().next().value as string | undefined;

  if (!start) return false;

  const visited = new Set<string>();
  const queue = [start];

  while (queue.length > 0) {
    const current = queue.shift()!;

    if (visited.has(current)) continue;

    visited.add(current);

    for (const neighbor of graph.get(current) ?? []) {
      if (!visited.has(neighbor)) {
        queue.push(neighbor);
      }
    }
  }

  // All traces must potentially be connected.
  return visited.size === graph.size;
};

export const findTileWithMultiplePossibilities = (
  possibilities: Possibilities,
) => {
  let result:
    | {
        x: number;
        y: number;
        possibilities: string[];
      }
    | undefined;

  for (let x = 0; x < possibilities.length; x++) {
    for (let y = 0; y < possibilities[x].length; y++) {
      const tiles = possibilities[x][y];

      if (tiles.length <= 1) continue;

      if (!result || tiles.length < result.possibilities.length) {
        result = {
          x,
          y,
          possibilities: tiles,
        };
      }
    }
  }

  return result;
};
export const solve = (board: Possibilities): string[][] | null => {
  // Step 1: Deduce everything possible.
  const possibilities = propagate(board);

  // Impossible arrangement.
  if (!possibilities) return null;

  // Step 2: Check whether all traces can still
  // potentially form one connected loop.
  if (!canFormSingleLoop(possibilities)) {
    return null;
  }

  // Step 3: Find an unresolved tile.
  const unknown = findTileWithMultiplePossibilities(possibilities);

  // Step 4: Everything is determined.
  if (!unknown) {
    return possibilities.map((row) => row.map((tiles) => tiles[0]));
  }

  // Step 5: Try each possible shape.
  for (const shape of unknown.possibilities) {
    const nextBoard = cloneBoard(possibilities);

    nextBoard[unknown.x][unknown.y] = [shape];

    const result = solve(nextBoard);

    if (result) return result;
  }

  return null;
};
