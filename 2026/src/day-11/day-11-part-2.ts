
import { readFile } from "../services/read-data";

export const Day11Part2 = async () => {
  const dataRead = "src/day-11/data/data.txt";
  const formatData = await readFile(dataRead);

  return 0;
};
