import { Day2Part1 } from "./day-2/day-2-part-1";

const Main = () => {
  const result = Day2Part1();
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
