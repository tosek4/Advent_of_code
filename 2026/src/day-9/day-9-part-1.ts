import { toMatrix } from "../services";
import { readFile } from "../services/read-data";
import { calculatePrintTime, deduceTiles } from "./utils/functions";

export const Day9Part1 = async () => {
  const dataRead = "src/day-9/data/data.txt";
  const formatData = toMatrix(await readFile(dataRead));

  const repairedData = deduceTiles(formatData);

  const result = repairedData.reduce((acc, row, rowIndex) => {
    const rowSum = row.reduce((rowAcc, tile, colIndex) => {
      return rowAcc + calculatePrintTime(tile, rowIndex, colIndex);
    }, 0);

    return acc + rowSum;
  }, 0);

  return result;
};
