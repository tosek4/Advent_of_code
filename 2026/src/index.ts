import {  Day3Part2 } from "./day-3/day-3-part-2";

const Main = () => {
  const result = Day3Part2();
  return result;
};

(async () => {
  try {
    const mainResult = await Main();
    console.log("Result: ", mainResult);
  } catch (error) {
    console.error("Error in Main:", error);
  }
})();
