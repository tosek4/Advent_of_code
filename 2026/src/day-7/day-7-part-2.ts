
import { readFile } from "../services/read-data";

export const Day7Part2 = async () => {
  const dataRead = "src/day-7/data/data.txt";
  const formatData = await readFile(dataRead);

  return 0;
};
