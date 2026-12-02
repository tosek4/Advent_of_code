
import { readFile } from "../services/read-data";

export const Day2Part2 = async () => {
  const dataRead = "src/day-2/data/data.txt";
  const formatData = await readFile(dataRead);

  return 0;
};
