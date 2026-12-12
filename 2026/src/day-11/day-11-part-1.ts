import { toLines } from "../services";
import { readFile } from "../services/read-data";

const calculate = (firstArg: string, secondArg: string, operator: string) => {
  const firstNum = parseInt(firstArg);
  const secondNum = parseInt(secondArg);

  switch (operator) {
    case "+":
      return firstNum + secondNum;
    case "-":
      return firstNum - secondNum;
    case "*":
      return firstNum * secondNum;
    case "/":
      return firstNum / secondNum;
    case "<":
      return firstNum < secondNum;
    case ">":
      return firstNum > secondNum;
    case "==":
      return firstNum === secondNum;
    default:
      throw new Error(`Invalid operator: ${operator}`);
  }
};

export const Day11Part1 = async () => {
  const dataRead = "src/day-11/data/data.txt";
  const formatData = toLines(await readFile(dataRead));

  let acc = 2026;

  for (const line of formatData) {
    const formatLine = line.split(" ");

    const firstArg = formatLine[2] === "acc" ? acc.toString() : formatLine[2];
    const operator = formatLine[3];
    const secondArg = formatLine[4] === "acc" ? acc.toString() : formatLine[4];

    const condition = formatLine[5];

    if (condition !== undefined) {
      const conditionFirstArg =
        formatLine[6] === "acc" ? acc.toString() : formatLine[6];
      const conditionOperator = formatLine[7];
      const conditionSecondArg =
        formatLine[8] === "acc" ? acc.toString() : formatLine[8];

      const conditionResult = calculate(
        conditionFirstArg,
        conditionSecondArg,
        conditionOperator,
      );

      if (conditionResult) {
        acc = calculate(firstArg, secondArg, operator) as number;
      } else {
        continue;
      }
    } else {
      acc = calculate(firstArg, secondArg, operator) as number;
    }
  }
  return acc;
};
