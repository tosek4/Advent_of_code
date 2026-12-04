import { toMatrix } from "../services";
import { readFile } from "../services/read-data";

export const Day4Part1 = async () => {
  const dataRead = "src/day-4/data/data.txt";
  const formatData = toMatrix(await readFile(dataRead));

  let validCount = 0;

  for (const barcode of formatData) {
    for (
      let patternLength = 1;
      patternLength <= barcode.length;
      patternLength++
    ) {
      const pattern = new Array(patternLength).fill(null);
      let isValid = true;

      for (let i = 0; i < barcode.length; i++) {
        const patternIndex = i % patternLength;
        const color = barcode[i];

        if (color === "?") continue;

        if (pattern[patternIndex] === null) {
          pattern[patternIndex] = color;
        } else if (pattern[patternIndex] !== color) {
          isValid = false;
          break;
        }
      }

      if (isValid) {
        validCount += patternLength;
        break;
      }
    }
  }

  return validCount;
};
