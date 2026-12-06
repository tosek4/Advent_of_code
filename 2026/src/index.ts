import { Day5Part2 } from "./day-5/day-5-part-2";

const Main = () => {
  const result = Day5Part2();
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
