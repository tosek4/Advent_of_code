import { readFile } from "../services/read-data";
import { Equation, Instruction } from "./types";

function parseInstructions(input: string): Instruction[] {
  const lines = input.trim().split(/\r?\n/);

  return lines.map((line): Instruction => {
    const absolute = line.match(/^(\S+) is at (-?\d+),(-?\d+)$/);

    if (absolute) {
      return {
        type: "absolute",
        name: absolute[1],
        x: Number(absolute[2]),
        y: Number(absolute[3]),
      };
    }

    const relative = line.match(/^(\S+) is ([+-]?\d+),([+-]?\d+) from (\S+)$/);

    if (relative) {
      return {
        type: "relative",
        name: relative[1],
        x: Number(relative[2]),
        y: Number(relative[3]),
        reference: relative[4],
      };
    }

    const between = line.match(/^(\S+) is between (\S+) and (\S+)$/);

    if (between) {
      return {
        type: "between",
        name: between[1],
        first: between[2],
        second: between[3],
      };
    }

    throw new Error(`Invalid instruction: ${line}`);
  });
}

function buildEquations(instructions: Instruction[]) {
  const locations = new Map<string, number>();

  function getIndex(name: string): number {
    if (!locations.has(name)) {
      locations.set(name, locations.size);
    }

    return locations.get(name)!;
  }

  for (const instruction of instructions) {
    getIndex(instruction.name);

    if (instruction.type === "relative") {
      getIndex(instruction.reference);
    }

    if (instruction.type === "between") {
      getIndex(instruction.first);
      getIndex(instruction.second);
    }
  }

  const totalLocations = locations.size;

  const xEquations: Equation[] = [];
  const yEquations: Equation[] = [];

  for (const instruction of instructions) {
    const xRow = new Float64Array(totalLocations + 1);
    const yRow = new Float64Array(totalLocations + 1);

    const current = getIndex(instruction.name);

    if (instruction.type === "absolute") {
      xRow[current] = 1;
      xRow[totalLocations] = instruction.x;

      yRow[current] = 1;
      yRow[totalLocations] = instruction.y;
    }

    if (instruction.type === "relative") {
      const reference = getIndex(instruction.reference);

      xRow[current] += 1;
      xRow[reference] -= 1;
      xRow[totalLocations] = instruction.x;

      yRow[current] += 1;
      yRow[reference] -= 1;
      yRow[totalLocations] = instruction.y;
    }

    if (instruction.type === "between") {
      const first = getIndex(instruction.first);
      const second = getIndex(instruction.second);

      xRow[current] += 2;
      xRow[first] -= 1;
      xRow[second] -= 1;

      yRow[current] += 2;
      yRow[first] -= 1;
      yRow[second] -= 1;
    }

    xEquations.push(xRow);
    yEquations.push(yRow);
  }

  return {
    xEquations,
    yEquations,
    locations,
    totalLocations,
  };
}

function solveEquations(
  equations: Equation[],
  variableCount: number,
  targetIndex: number,
): number {
  const EPSILON = 1e-8;

  const rows = equations.length;
  const columns = variableCount + 1;

  // Copy the equations because elimination modifies them.
  const matrix = equations.map((row) => new Float64Array(row));

  // Stores which row contains the pivot for each variable.
  const pivotRows = new Int32Array(variableCount);
  pivotRows.fill(-1);

  let pivotRow = 0;

  // Forward elimination + reduction.
  for (let column = 0; column < variableCount && pivotRow < rows; column++) {
    // Find the best pivot.
    let bestRow = pivotRow;
    let maxValue = 0;

    for (let row = pivotRow; row < rows; row++) {
      const value = Math.abs(matrix[row][column]);

      if (value > maxValue) {
        maxValue = value;
        bestRow = row;
      }
    }

    // No pivot in this column: this is a free variable.
    if (maxValue < EPSILON) {
      continue;
    }

    // Swap rows.
    [matrix[pivotRow], matrix[bestRow]] = [matrix[bestRow], matrix[pivotRow]];

    // Normalize pivot row.
    const pivot = matrix[pivotRow][column];

    for (let j = column + 1; j < columns; j++) {
      matrix[pivotRow][j] /= pivot;
    }

    matrix[pivotRow][column] = 1;

    // Eliminate this variable from every other row.
    for (let row = 0; row < rows; row++) {
      if (row === pivotRow) continue;

      const factor = matrix[row][column];

      if (Math.abs(factor) < EPSILON) {
        matrix[row][column] = 0;
        continue;
      }

      for (let j = column + 1; j < columns; j++) {
        matrix[row][j] -= factor * matrix[pivotRow][j];
      }

      matrix[row][column] = 0;
    }

    pivotRows[column] = pivotRow;
    pivotRow++;
  }

  // Check for inconsistent equations.
  for (let row = 0; row < rows; row++) {
    let allZero = true;

    for (let column = 0; column < variableCount; column++) {
      if (Math.abs(matrix[row][column]) > EPSILON) {
        allZero = false;
        break;
      }
    }

    if (allZero && Math.abs(matrix[row][variableCount]) > EPSILON) {
      throw new Error("The equation system is inconsistent.");
    }
  }

  // Is the target variable a pivot variable?
  const targetRow = pivotRows[targetIndex];

  if (targetRow === -1) {
    throw new Error("Target coordinate is not uniquely determined.");
  }

  // Check whether the target depends on any free variables.
  for (let column = 0; column < variableCount; column++) {
    if (pivotRows[column] === -1) {
      if (Math.abs(matrix[targetRow][column]) > EPSILON) {
        throw new Error("Target coordinate is not uniquely determined.");
      }
    }
  }

  return matrix[targetRow][variableCount];
}

export const Day7Part2 = async () => {
  const dataRead = "src/day-7/data/data.txt";
  const input = await readFile(dataRead);
  const instructions = parseInstructions(input);

  const { xEquations, yEquations, locations, totalLocations } =
    buildEquations(instructions);

  const target = "X";
  const targetIndex = locations.get(target);

  if (targetIndex === undefined) {
    throw new Error(`Location ${target} was not found.`);
  }

  const x = solveEquations(xEquations, totalLocations, targetIndex);
  const y = solveEquations(yEquations, totalLocations, targetIndex);

  return `${x},${y}`;
};
