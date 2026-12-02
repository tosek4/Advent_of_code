import { toCharacters } from "../services";
import { readFile } from "../services/read-data";
import { getDistance } from "./utils";


export const Day2Part2 = async () => {
  const dataRead = "src/day-2/data/data.txt";
  const formatData = toCharacters(await readFile(dataRead));

  let result = 0;

  formatData.sort((a, b) => {
    const order = "rvbgyo";
    return order.indexOf(a) - order.indexOf(b);
  });

  for (const color of formatData) {
    result += getDistance(result, color);
  }

  return result;
};
