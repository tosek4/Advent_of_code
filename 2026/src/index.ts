import { Day6Part2 } from "./day-6/day-6-part-2";

const Main = () => {
  const result = Day6Part2();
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
