import { readFile } from "../services/read-data";

type Range = {
  min: bigint;
  max: bigint;
};

type Instruction = {
  operation: "add" | "subtract";
  value: bigint;
  condition?: {
    operator: "<" | ">";
    value: bigint;
  };
};

const parseInstructions = (input: string): Instruction[] => {
  return input
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const match = line.match(
        /^acc = (?:acc \+ (-?\d+)|(-?\d+) - acc)(?: if acc ([<>]) (-?\d+))?$/,
      );

      if (!match) {
        throw new Error(`Invalid instruction: ${line}`);
      }

      return {
        operation: match[1] !== undefined ? "add" : "subtract",
        value: BigInt(match[1] ?? match[2]),
        condition: match[3]
          ? {
              operator: match[3] as "<" | ">",
              value: BigInt(match[4]),
            }
          : undefined,
      };
    });
};

const intersect = (
  range: Range,
  condition: Instruction["condition"],
  shouldPass: boolean,
): Range | null => {
  if (!condition) {
    return shouldPass ? range : null;
  }

  let { min, max } = range;
  const { operator, value } = condition;

  if (operator === "<") {
    if (shouldPass) {
      max = max < value ? max : value - BigInt(1);
    } else {
      min = min > value ? min : value;
    }
  } else {
    if (shouldPass) {
      min = min > value ? min : value + BigInt(1);
    } else {
      max = max < value ? max : value;
    }
  }

  return min <= max ? { min, max } : null;
};

const mergeRanges = (ranges: Range[]): Range[] => {
  if (ranges.length === 0) return [];

  ranges.sort((a, b) => (a.min < b.min ? -1 : a.min > b.min ? 1 : 0));

  const merged: Range[] = [{ ...ranges[0] }];

  for (let i = 1; i < ranges.length; i++) {
    const current = ranges[i];
    const last = merged[merged.length - 1];

    if (current.min <= last.max + BigInt(1)) {
      if (current.max > last.max) {
        last.max = current.max;
      }
    } else {
      merged.push({ ...current });
    }
  }

  return merged;
};

const reverseInstruction = (
  ranges: Range[],
  instruction: Instruction,
): Range[] => {
  const result: Range[] = [];

  for (const range of ranges) {
    let previous: Range;

    if (instruction.operation === "add") {
      previous = {
        min: range.min - instruction.value,
        max: range.max - instruction.value,
      };
    } else {
      previous = {
        min: instruction.value - range.max,
        max: instruction.value - range.min,
      };
    }

    const executed = intersect(previous, instruction.condition, true);

    if (executed) {
      result.push(executed);
    }

    if (instruction.condition) {
      const skipped = intersect(range, instruction.condition, false);

      if (skipped) {
        result.push(skipped);
      }
    }
  }

  return mergeRanges(result);
};

export const Day11Part2 = async () => {
  const dataRead = "src/day-11/data/data.txt";
  const formatData = parseInstructions(await readFile(dataRead));

  let ranges: Range[] = [{ min: BigInt(2026), max: BigInt(2026) }];

  for (let i = formatData.length - 1; i >= 0; i--) {
    ranges = reverseInstruction(ranges, formatData[i]);
  }

  return ranges.reduce(
    (total, range) => total + range.max - range.min + BigInt(1),
    BigInt(0),
  );
};
