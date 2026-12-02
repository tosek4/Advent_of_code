import { Day2Part2 } from "./day-2/day-2-part-2";

const Main = () => {
  const result = Day2Part2();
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
