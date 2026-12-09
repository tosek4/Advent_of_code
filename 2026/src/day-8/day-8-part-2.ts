
import { readFile } from "../services/read-data";

export const Day8Part2 = async () => {
  const dataRead = "src/day-8/data/data.txt";
  const formatData = await readFile(dataRead);

  return 0;
};
