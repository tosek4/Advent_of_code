import { Day4Part1 } from "./day-4/day-4-part-1";

const Main = () => {
  const result = Day4Part1();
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
