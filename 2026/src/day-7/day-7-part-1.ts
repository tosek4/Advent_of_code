import { toLines } from "../services";
import { readFile } from "../services/read-data";
import { Instruction } from "./types";

export const Day7Part1 = async () => {
  const dataRead = "src/day-7/data/data.txt";
  const formatData = toLines(await readFile(dataRead));

  const instructions: Instruction[] = [];

  for (const line of formatData) {
    const parts = line.split(" ");

    const name = parts[0];

    if (parts[2] === "at") {
      const x = Number(parts[3].split(",")[0]);
      const y = Number(parts[3].split(",")[1]);
      instructions.push({
        type: "absolute",
        name: name,
        x: x,
        y: y,
      });
    } else if (parts[3] === "from") {
      const x = Number(parts[2].split(",")[0]);
      const y = Number(parts[2].split(",")[1]);
      instructions.push({
        type: "relative",
        name: name,
        x: x,
        y: y,
        reference: parts[4],
      });
    } else if (parts[2] === "between") {
      instructions.push({
        type: "between",
        name: name,
        first: parts[3],
        second: parts[5],
      });
    }
  }

  const locations = new Map<string, [number, number]>();

  function getCoordinates(
    name: string,
    visited = new Set<string>(),
  ): [number, number] {
    const cached = locations.get(name);
    if (cached) return cached;

    if (visited.has(name)) {
      throw new Error(`Circular dependency detected: ${name}`);
    }

    const instruction = instructions.find((i) => i.name === name);

    if (!instruction) {
      throw new Error(`Instruction ${name} not found`);
    }

    visited.add(name);

    let coordinates: [number, number];

    if (instruction.type === "absolute") {
      coordinates = [instruction.x, instruction.y];
    } else if (instruction.type === "relative") {
      const [refX, refY] = getCoordinates(instruction.reference, visited);

      coordinates = [refX + instruction.x, refY + instruction.y];
    } else {
      const [firstX, firstY] = getCoordinates(instruction.first, visited);

      const [secondX, secondY] = getCoordinates(instruction.second, visited);

      coordinates = [
        Math.floor((firstX + secondX) / 2),
        Math.floor((firstY + secondY) / 2),
      ];
    }

    visited.delete(name);

    locations.set(name, coordinates);

    return coordinates;
  }

  const wantedResult = getCoordinates("SHOVEL");

  return wantedResult;
};
