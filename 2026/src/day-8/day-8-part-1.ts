import { toLines } from "../services";
import { readFile } from "../services/read-data";

export const Day8Part1 = async () => {
  const dataRead = "src/day-8/data/data.txt";
  const formatData = toLines(await readFile(dataRead));

  let initPass: string = "";
  let startPosition: number = 0;
  let passwordLength: number = 0;

  for (const line of formatData) {
    const [key, value] = line.split(": ");
    switch (key) {
      case "Seed":
        initPass = value;
        break;
      case "Password start":
        startPosition = Number(value);
        break;
      case "Password length":
        passwordLength = Number(value);
        break;
    }
  }

  const reverseString = (str: string): string => {
    return str.split("").reverse().join("");
  };

  let k = 0;
  while (initPass.length < startPosition + passwordLength) {
    const charCode = initPass.slice(k, k + k + 1);
    initPass += reverseString(charCode);
    k++;
  }

  return initPass.slice(startPosition - 1, startPosition + passwordLength - 1);
};
