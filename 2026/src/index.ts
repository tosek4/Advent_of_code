import { Day4Part2 } from "./day-4/day-4-part-2";

const Main = () => {
  const result = Day4Part2();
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
