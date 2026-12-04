import { readFile } from "../services/read-data";

export const Day4Part2 = async () => {
  const dataRead = "src/day-4/data/data.txt";
  const formatData = (await readFile(dataRead)).split("\n").join("");

  let validCount = 0;

  for (
    let patternLength = 1;
    patternLength <= formatData.length;
    patternLength++
  ) {
    const pattern = new Array(patternLength).fill(null);
    let isValid = true;

    for (let i = 0; i < formatData.length; i++) {
      const patternIndex = i % patternLength;
      const color = formatData[i];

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

  return validCount;
};
