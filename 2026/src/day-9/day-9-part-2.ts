import { toMatrix } from "../services";
import { readFile } from "../services/read-data";
import { initializePossibilities } from "./utils";
import { calculatePrintTime, solve } from "./utils/functions";

export const Day9Part2 = async () => {
  const dataRead = "src/day-9/data/data.txt";
  const formatData = toMatrix(await readFile(dataRead));

  const possibilities = initializePossibilities(formatData);

  const repairedBoard = solve(possibilities);

  if (!repairedBoard) {
    throw new Error("No valid circuit found");
  }

  const result = repairedBoard.reduce((acc, row, rowIndex) => {
    const rowSum = row.reduce((rowAcc, tile, colIndex) => {
      return rowAcc + calculatePrintTime(tile, rowIndex, colIndex);
    }, 0);

    return acc + rowSum;
  }, 0);

  return result;
};
