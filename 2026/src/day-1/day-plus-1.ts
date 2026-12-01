
import { readFile } from "./readData";

export const DayPlus1 = async () => {
  const dataRead = "src/day-1/data/data.txt";
  const formatData = (await readFile(dataRead))
  
  return 0
}
