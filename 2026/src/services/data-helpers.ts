/**
 * Split input into lines.
 */
export const toLines = (data: string): string[] => {
  return data.trim().split(/\r?\n/);
};

/**
 * Split input into individual characters.
 */
export const toCharacters = (data: string): string[] => {
  return data.trim().split("");
};

/**
 * Convert input lines into numbers.
 */
export const toNumbers = (data: string): number[] => {
  return toLines(data).map(Number);
};

/**
 * Convert input into a 2D matrix.
 */
export const toMatrix = (data: string): string[][] => {
  return toLines(data).map((line) => line.split(""));
};

/**
 * Count how many times each value appears.
 */
export const countOccurrences = <T>(arr: T[]): Map<T, number> => {
  const map = new Map<T, number>();

  for (const value of arr) {
    map.set(value, (map.get(value) ?? 0) + 1);
  }

  return map;
};

/**
 * Sort occurrences from most frequent to least frequent.
 */
export const sortOccurrences = <T>(map: Map<T, number>): Map<T, number> => {
  return new Map([...map.entries()].sort((a, b) => b[1] - a[1]));
};

/**
 * Get unique values.
 */
export const uniqueValues = <T>(arr: T[]): T[] => {
  return [...new Set(arr)];
};
/**
 * Get a cell from a 2D matrix.
 */
export const getCell = <T>(matrix: T[][], row: number, col: number): T | undefined => {
  if (isInsideMatrix(matrix, row, col)) {
    return matrix[row][col];
  }
  return undefined;
};

/**
 * Check if a position is inside the matrix.
 */
export const isInsideMatrix = (matrix: unknown[][], row: number, col: number): boolean => {
  return (
    row >= 0 &&
    row < matrix.length &&
    col >= 0 &&
    col < matrix[0].length
  );
};