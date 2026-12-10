import { toMatrix } from "../services";
import { readFile } from "../services/read-data";
import { solveRegion } from "./utils";

export const Day10Part2 = async () => {
  const dataRead = "src/day-10/data/data.txt";
  const formatData = toMatrix(await readFile(dataRead));

  const regions: string[][][] = [];
  let currentRegion: string[][] = [];

  for (const row of formatData) {
    if (row.length === 0) {
      if (currentRegion.length > 0) {
        regions.push(currentRegion);
        currentRegion = [];
      }
    } else {
      currentRegion.push(row);
    }
  }

  if (currentRegion.length > 0) {
    regions.push(currentRegion);
  }

  let result = 1;

  for (let i = 0; i < regions.length; i++) {
    const steps = solveRegion(regions[i]);

    if (steps === -1) {
      throw new Error(`Region ${i + 1} has no solution`);
    }

    result *= steps;
  }

  return result;
};
