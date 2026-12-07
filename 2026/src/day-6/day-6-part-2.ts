
import { readFile } from "../services/read-data";

export const Day6Part2 = async () => {
  const dataRead = "src/day-6/data/data.txt";
  const formatData = await readFile(dataRead);

  return 0;
};
