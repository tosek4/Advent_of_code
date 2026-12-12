import { Day11Part2 } from "./day-11/day-11-part-2";

const Main = () => {
  const result = Day11Part2();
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
