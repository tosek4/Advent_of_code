import { Day7Part2 } from "./day-7/day-7-part-2";

const Main = () => {
  const result = Day7Part2();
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
