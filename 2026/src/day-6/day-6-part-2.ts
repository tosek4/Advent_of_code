import { readFile } from "../services/read-data";
import { toLines } from "../services";

export const Day6Part2 = async () => {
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

  const maxCoordinate = gridSize - 1;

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

  // BFS from every corner
  const cornerDistances = corners.map((corner) => ({
    corner,
    distances: bfs(corner, newMapData),
  }));

  let cornerA: Map<number, number> | undefined;
  let cornerB: Map<number, number> | undefined;

  for (let i = 0; i < cornerDistances.length; i++) {
    for (let j = i + 1; j < cornerDistances.length; j++) {
      const distance = cornerDistances[i].distances.get(
        cornerDistances[j].corner,
      );

      if (distance === maxCoordinate) {
        cornerA = cornerDistances[i].distances;
        cornerB = cornerDistances[j].distances;
        break;
      }
    }

    if (cornerA && cornerB) break;
  }

  if (!cornerA || !cornerB) {
    throw new Error("Could not find adjacent corners");
  }

  const localCoordinates = new Map<number, [number, number]>();

  for (const light of newMapData.keys()) {
    const dA = cornerA.get(light)!;
    const dB = cornerB.get(light)!;

    const x = (dA + dB - maxCoordinate) / 2;
    const y = (dA - dB + maxCoordinate) / 2;

    localCoordinates.set(light, [x, y]);
  }

  const targets = new Map<number, [number, number]>([
    [1, [47, 30]],
    [2, [29, 59]],
    [3, [56, 35]],
  ]);


  const transformations = [
    ([x, y]: [number, number]): [number, number] => [x, y],
    ([x, y]: [number, number]): [number, number] => [maxCoordinate - y, x],
    ([x, y]: [number, number]): [number, number] => [
      maxCoordinate - x,
      maxCoordinate - y,
    ],
    ([x, y]: [number, number]): [number, number] => [y, maxCoordinate - x],
    ([x, y]: [number, number]): [number, number] => [maxCoordinate - x, y],
    ([x, y]: [number, number]): [number, number] => [x, maxCoordinate - y],
    ([x, y]: [number, number]): [number, number] => [y, x],
    ([x, y]: [number, number]): [number, number] => [
      maxCoordinate - y,
      maxCoordinate - x,
    ],
  ];

  for (const transform of transformations) {
    const position1 = transform(localCoordinates.get(1)!);
    const target1 = targets.get(1)!;

    const offsetX = target1[0] - position1[0];
    const offsetY = target1[1] - position1[1];

    let valid = true;

    for (const [light, target] of targets) {
      const [x, y] = transform(localCoordinates.get(light)!);

      if (x + offsetX !== target[0] || y + offsetY !== target[1]) {
        valid = false;
        break;
      }
    }

    if (valid) {
      const light2026 = localCoordinates.get(2026);

      if (!light2026) {
        throw new Error("Light 2026 was not found");
      }

      const [x, y] = transform(light2026);

      const result: [number, number] = [x + offsetX, y + offsetY];

      return result;
    }
  }

  throw new Error("Could not find the correct orientation");
};
