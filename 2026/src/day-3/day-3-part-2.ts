import { toMatrix } from "../services";
import { readFile } from "../services/read-data";

type Point = [number, number];

export const Day3Part2 = async () => {
  const dataRead = "src/day-3/data/testData.txt";
  const grid = toMatrix(await readFile(dataRead));

  const rows = grid.length;
  const cols = grid[0].length;

  const isTree = (r: number, c: number): boolean =>
    r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] === "#";

  const trees: Point[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "#") trees.push([r, c]);
    }
  }

  let count = 0;

  for (let i = 0; i < trees.length; i++) {
    const [ar, ac] = trees[i];

    for (let j = 0; j < trees.length; j++) {
      if (i === j) continue;

      const [br, bc] = trees[j];
      const dr = br - ar;
      const dc = bc - ac;

      const cr = br - dc;
      const cc = bc + dr;
      const dRow = ar - dc;
      const dCol = ac + dr;

      if (isTree(cr, cc) && isTree(dRow, dCol)) {
        count++;
      }
    }
  }

  return count / 4;
};
