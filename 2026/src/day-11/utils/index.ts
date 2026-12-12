export const calculate = (
  firstArg: string,
  secondArg: string,
  operator: string,
) => {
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
