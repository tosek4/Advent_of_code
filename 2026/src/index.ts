import { Day9Part2 } from "./day-9/day-9-part-2";

const Main = () => {
  const result = Day9Part2();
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
