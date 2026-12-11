import { Day9Part1 } from "./day-9/day-9-part-1";

const Main = () => {
  const result = Day9Part1();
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
