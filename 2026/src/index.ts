import { Day7Part1 } from "./day-7/day-7-part-1";

const Main = () => {
  const result = Day7Part1();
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
