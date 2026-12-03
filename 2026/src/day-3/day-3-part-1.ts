// import { toMatrix } from "../services";
// import { readFile } from "../services/read-data";

// type Point = [number, number];

// function isAxisAlignedSquare(points: [Point, Point, Point, Point]): boolean {
//   const xs = new Set<number>();
//   const ys = new Set<number>();
//   const uniquePoints = new Set<string>();

//   for (const [x, y] of points) {
//     xs.add(x);
//     ys.add(y);
//     uniquePoints.add(`${x},${y}`);
//   }

//   if (uniquePoints.size !== 4 || xs.size !== 2 || ys.size !== 2) {
//     return false;
//   }

//   const [x1, x2] = [...xs];
//   const [y1, y2] = [...ys];

//   return Math.abs(x1 - x2) === Math.abs(y1 - y2);
// }

// export const Day3Part1 = async () => {
//   const dataRead = "src/day-3/data/data.txt";
//   const formatData = toMatrix(await readFile(dataRead));

//   let countSquares = 0;
//   const treesWithCoordinates: [number, number][] = [];

//   for (let row = 0; row < formatData.length; row++) {
//     for (let col = 0; col < formatData[row].length; col++) {
//       const cell = formatData[row][col];
//       if (cell === "#") {
//         treesWithCoordinates.push([row, col]);
//       }
//     }
//   }

//   for (let i = 0; i < treesWithCoordinates.length; i++) {
//     for (let j = i + 1; j < treesWithCoordinates.length; j++) {
//       for (let k = j + 1; k < treesWithCoordinates.length; k++) {
//         for (let l = k + 1; l < treesWithCoordinates.length; l++) {
//           const points: [Point, Point, Point, Point] = [
//             treesWithCoordinates[i],
//             treesWithCoordinates[j],
//             treesWithCoordinates[k],
//             treesWithCoordinates[l],
//           ];
//           if (isAxisAlignedSquare(points)) {
//             countSquares++;
//           }
//         }
//       }
//     }
//   }

//   return countSquares;
// };

// this first solution is not working because it is too slow for large inputs. The time complexity is O(n^4) where n is the number of trees. We need to find a more efficient solution.

import { toMatrix } from "../services";
import { readFile } from "../services/read-data";

export const Day3Part1 = async () => {
  const dataRead = "src/day-3/data/testData.txt";
  const grid = toMatrix(await readFile(dataRead));

  const rows = grid.length;
  const cols = grid[0].length;

  let countSquares = 0;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (grid[row][col] !== "#") continue;

      const maxSide = Math.min(rows - 1 - row, cols - 1 - col);

      for (let side = 1; side <= maxSide; side++) {
        if (
          grid[row][col + side] === "#" &&
          grid[row + side][col] === "#" &&
          grid[row + side][col + side] === "#"
        ) {
          countSquares++;
        }
      }
    }
  }

  return countSquares;
};
