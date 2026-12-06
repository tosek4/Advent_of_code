
import { readFile } from "../services/read-data";

export const Day5Part2 = async () => {
  const dataRead = "src/day-5/data/data.txt";
  const formatData = await readFile(dataRead);

  return 0;
};
