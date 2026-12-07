import { toLines } from "../services";
import { readFile } from "../services/read-data";

export const Day6Part1 = async () => {
  const dataRead = "src/day-6/data/data.txt";
  const formatData = toLines(await readFile(dataRead));

  const newMapData = new Map<number, number[]>();

  const addConnection = (light: number, connection: number) => {
    if (!newMapData.has(light)) {
      newMapData.set(light, []);
    }

    if (!newMapData.has(connection)) {
      newMapData.set(connection, []);
    }

    if (!newMapData.get(light)!.includes(connection)) {
      newMapData.get(light)!.push(connection);
    }

    if (!newMapData.get(connection)!.includes(light)) {
      newMapData.get(connection)!.push(light);
    }
  };

  for (const line of formatData) {
    const [light, connections] = line.split("-");
    const lightNum = Number(light);
    const connectionsNum = connections.split(",").map(Number);

    for (const connection of connectionsNum) {
      addConnection(lightNum, connection);
    }
  }

  const gridSize = Math.sqrt(newMapData.size);

  if (!Number.isInteger(gridSize)) {
    throw new Error("The grid is not square");
  }


  const bfs = (
    start: number,
    graph: Map<number, number[]>,
  ): Map<number, number> => {
    const distances = new Map<number, number>();
    const queue = [start];

    distances.set(start, 0);

    let index = 0;

    while (index < queue.length) {
      const current = queue[index++];

      for (const neighbor of graph.get(current) ?? []) {
        if (distances.has(neighbor)) continue;

        distances.set(neighbor, distances.get(current)! + 1);
        queue.push(neighbor);
      }
    }

    return distances;
  };

  const corners = [...newMapData.entries()]
    .filter(([, connections]) => connections.length === 2)
    .map(([light]) => light);

  if (corners.length !== 4) {
    throw new Error("Expected exactly four corners");
  }

  const distancesFromCorners = corners.map((corner) => bfs(corner, newMapData));
  const targetDistance = gridSize - 1;

  for (const light of newMapData.keys()) {
    const distances = distancesFromCorners.map((distanceMap) =>
      distanceMap.get(light),
    );

    if (distances.every((distance) => distance === targetDistance)) {
      return light;
    }
  }

  throw new Error("Center not found");
};
