export const add = (num1: number, num2: number): number => {
  if (num1 === 0) {
    return num2;
  }

  return Number(`${num1}${num2}`);
};

export const multiply = (num1: number, num2: number): number => {
  return num1 * num2;
};

export const divide = (num1: number, num2: number): number => {
  return Math.floor(num1 / num2);
};

export const replace = (num1: number, num2: number[]): number => {
  const [wantedNum, replaceNum] = num2;

  const result = num1
    .toString()
    .split(wantedNum.toString())
    .join(replaceNum.toString());

  return Number(result);
};

export const toOctal = (num: number): string => {
  return num.toString(8);
};

export const backspace = (num: number): number => {
  if (num < 10) {
    return 0;
  }

  return Number(num.toString().slice(0, -1));
};

// Apply one microwave button.
export const applyOperation = (num: number, operation: string): number => {
  if (operation === "oct") {
    return Number(toOctal(num));
  }

  if (operation === "bksp") {
    return backspace(num);
  }

  if (operation.startsWith("*")) {
    return multiply(num, Number(operation.slice(1)));
  }

  if (operation.startsWith("/")) {
    return divide(num, Number(operation.slice(1)));
  }

  if (operation.includes("->")) {
    const [from, to] = operation.split("->");

    return replace(num, [Number(from), Number(to)]);
  }

  // Digit button: append the digit.
  return add(num, Number(operation));
};
