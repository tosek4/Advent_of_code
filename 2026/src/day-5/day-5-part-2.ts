import { readFile } from "../services/read-data";
import { applyOperation } from "./utils";

//  The important difference from Part 1 is that we don't have a limit of three iterations.
//  We continue until there are no new numbers to discover.

export const Day5Part2 = async () => {
  const dataRead = "src/day-5/data/data.txt";
  const input = (await readFile(dataRead)).trim();

  const buttons = input.split(/\s+/).map((button) => button.slice(1, -1));
  const MAX_VALUE = 9999;
  const visited = new Set<number>();
  const queue: number[] = [0];

  visited.add(0);

  let index = 0;

  while (index < queue.length) {
    const currentNum = queue[index];

    index++;

    for (const button of buttons) {
      const newNum = applyOperation(currentNum, button);

      if (newNum > MAX_VALUE) {
        continue;
      }

      if (visited.has(newNum)) {
        continue;
      }

      visited.add(newNum);
      queue.push(newNum);
    }
  }

  const result = [...visited].reduce((sum, num) => sum + num, 0);

  return result;
};
