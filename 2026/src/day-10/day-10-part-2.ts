
import { readFile } from "../services/read-data";

export const Day10Part2 = async () => {
  const dataRead = "src/day-10/data/data.txt";
  const formatData = await readFile(dataRead);

  return 0;
};
