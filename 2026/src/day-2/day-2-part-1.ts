import { toCharacters } from "../services";
import { readFile } from "../services/read-data";

const colors = "roygbv";
function getDistance(currentPosition: number, target: string) {
  const currentColor = currentPosition % 6;
  const targetColor = colors.indexOf(target);

  return (targetColor - currentColor + 6) % 6 || 6;
}

export const Day2Part1 = async () => {
  const dataRead = "src/day-2/data/data.txt";
  const formatData = toCharacters(await readFile(dataRead));

  let result = 0;
  for (const color of formatData) {
    result += getDistance(result, color);
  }

  return result;
};
