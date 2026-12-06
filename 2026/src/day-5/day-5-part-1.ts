import { readFile } from "../services/read-data";
import { applyOperation } from "./utils";

export const Day5Part1 = async (): Promise<number> => {
  const dataRead = "src/day-5/data/data.txt";

  const input = (await readFile(dataRead)).trim();

  const buttons = input.split(/\s+/).map((button) => button.slice(1, -1));

  const allNumbers = new Set<number>([0]);

  let currentNumbers = new Set<number>([0]);

  for (let press = 1; press <= 3; press++) {
    const nextNumbers = new Set<number>();

    for (const num of currentNumbers) {
      for (const button of buttons) {
        const newNum = applyOperation(num, button);

        nextNumbers.add(newNum);
        allNumbers.add(newNum);
      }
    }
    currentNumbers = nextNumbers;
  }

  const result = [...allNumbers].reduce((sum, num) => sum + num, 0);

  return result;
};
