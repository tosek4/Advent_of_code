import { Day5Part1 } from "./day-5/day-5-part-1";

const Main = () => {
  const result = Day5Part1();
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
