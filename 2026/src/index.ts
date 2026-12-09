import { Day8Part2 } from "./day-8/day-8-part-2";

const Main = () => {
  const result = Day8Part2();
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
