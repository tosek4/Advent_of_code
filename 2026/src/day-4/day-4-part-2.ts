
import { readFile } from "../services/read-data";

export const Day4Part2 = async () => {
  const dataRead = "src/day-4/data/data.txt";
  const formatData = await readFile(dataRead);

  return 0;
};
