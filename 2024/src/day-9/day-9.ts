import { readFile } from "./readData";

export const Day9 = async () => {
  const dataRead = "src/day-9/data/data.txt";
  const formatData = (await readFile(dataRead))
    .split("")
    .map((line) => Number(line));

  let individualBlock: (number | string)[] = [];
  let id: number = 0;
  let flag: boolean = false;

  for (const line of formatData) {
    if (flag) {
      individualBlock.push(...Array(line).fill("."));
      flag = false;
    } else {
      individualBlock.push(...Array(line).fill(id));
      id++;
      flag = true;
    }
  }

  for (let i = 0; i < individualBlock.length; i++) {
    const currentValue = individualBlock[i];
    if (currentValue === ".") {
      for (let j = individualBlock.length - 1; j >= i; j--) {
        if (Number(individualBlock[j])) {
          individualBlock[i] = individualBlock[j];
          individualBlock[j] = ".";
          break;
        }
      }
      continue;
    }
  }

  let finalResult: number = 0;
  for (let i = 0; i < individualBlock.length; i++) {
    if (Number(individualBlock[i])) {
      finalResult += Number(individualBlock[i]) * i;
    }
  }

  return finalResult;
};
