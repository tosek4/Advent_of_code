
import { readFile } from "../services/read-data";

export const Day9Part2 = async () => {
  const dataRead = "src/day-9/data/data.txt";
  const formatData = await readFile(dataRead);

  return 0;
};
