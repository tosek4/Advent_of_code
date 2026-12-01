import { readFile } from "../../services/read-data";

export const DayPlus1 = async () => {
  const dataRead = "src/day-1/data/data.txt";
  const formatData = (await readFile(dataRead))
    .trim()
    .split("\n")
    .map((item) => parseInt(item));

  const mapItems = new Map<number, number>();
  for (const item of formatData) {
    mapItems.set(item, (mapItems.get(item) ?? 0) + 1);
  }

  const sortedMap = new Map<number, number>(
    [...mapItems.entries()].sort((a, b) => a[1] - b[1]),
  );

  const firstThreeItems = Array.from(sortedMap.entries()).slice(0, 3);

  const sumOfLastThreeItems = firstThreeItems.reduce(
    (acc, [key, value]) => acc * key,
    1,
  );

  return sumOfLastThreeItems;
};
