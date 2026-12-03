import { Day3Part1 } from "./day-3/day-3-part-1";

const Main = () => {
  const result = Day3Part1();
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
