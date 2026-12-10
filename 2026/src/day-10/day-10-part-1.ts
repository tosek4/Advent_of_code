import { toMatrix } from "../services";
import { readFile } from "../services/read-data";

type Position = [number, number];

function findPositions(matrix: string[][], symbol: string): Position[] {
  const positions: Position[] = [];

  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
      if (matrix[row][col] === symbol) {
        positions.push([row, col]);
      }
    }
  }

  return positions;
}

function bfs(matrix: string[][], start: Position): Map<string, number> {
  const queue: { position: Position; distance: number }[] = [
    { position: start, distance: 0 },
  ];

  const visited = new Set<string>();
  const distances = new Map<string, number>();

  const directions: Position[] = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];

  const startKey = `${start[0]},${start[1]}`;

  visited.add(startKey);
  distances.set(startKey, 0);

  let head = 0;

  while (head < queue.length) {
    const { position, distance } = queue[head++];
    const [row, col] = position;

    for (const [dr, dc] of directions) {
      const newRow = row + dr;
      const newCol = col + dc;

      if (
        newRow < 0 ||
        newRow >= matrix.length ||
        newCol < 0 ||
        newCol >= matrix[newRow].length
      ) {
        continue;
      }

      if (matrix[newRow][newCol] === "#") {
        continue;
      }

      const key = `${newRow},${newCol}`;

      if (visited.has(key)) {
        continue;
      }

      visited.add(key);
      distances.set(key, distance + 1);

      queue.push({
        position: [newRow, newCol],
        distance: distance + 1,
      });
    }
  }

  return distances;
}

function findMinimumAssignment(distances: number[][]): number {
  const robotCount = distances.length;
  const shelterCount = distances[0].length;

  let minimum = Infinity;

  function backtrack(
    robot: number,
    usedShelters: Set<number>,
    total: number,
  ): void {
    if (robot === robotCount) {
      minimum = Math.min(minimum, total);
      return;
    }

    if (total >= minimum) {
      return;
    }

    for (let shelter = 0; shelter < shelterCount; shelter++) {
      if (usedShelters.has(shelter)) {
        continue;
      }

      const distance = distances[robot][shelter];

      if (distance === Infinity) {
        continue;
      }

      usedShelters.add(shelter);

      backtrack(robot + 1, usedShelters, total + distance);

      usedShelters.delete(shelter);
    }
  }

  backtrack(0, new Set(), 0);

  return minimum;
}

function solveRegion(matrix: string[][]): number {
  const robots = findPositions(matrix, "@");
  const shelters = findPositions(matrix, "S");

  if (robots.length !== shelters.length) {
    throw new Error("Number of robots and shelters does not match");
  }

  const distances: number[][] = [];

  for (const robot of robots) {
    const reachable = bfs(matrix, robot);

    const robotDistances = shelters.map((shelter) => {
      const key = `${shelter[0]},${shelter[1]}`;

      return reachable.get(key) ?? Infinity;
    });

    distances.push(robotDistances);
  }

  const minimum = findMinimumAssignment(distances);

  if (!Number.isFinite(minimum)) {
    throw new Error("No valid robot-to-shelter assignment");
  }

  return minimum;
}

export const Day10Part1 = async () => {
  const dataRead = "src/day-10/data/data.txt";
  const formatData = toMatrix(await readFile(dataRead));

  const allMatrix: string[][][] = formatData.reduce(
    (acc: string[][][], curr: string[]) => {
      if (curr.length === 0) {
        if (acc.length > 0 && acc[acc.length - 1].length > 0) {
          acc.push([]);
        }
      } else {
        if (acc.length === 0) {
          acc.push([]);
        }

        acc[acc.length - 1].push(curr);
      }

      return acc;
    },
    [],
  );

  const regions = allMatrix.filter((matrix) => matrix.length > 0);
  let result = 1;

  for (const matrix of regions) {
    const steps = solveRegion(matrix);

    result *= steps;
  }

  return result;
};
