import { toLines } from "../services";
import { readFile } from "../services/read-data";

export const Day8Part2 = async () => {
  const dataRead = "src/day-8/data/data.txt";
  const formatData = toLines(await readFile(dataRead));

  let initPass = "";
  let startPosition = BigInt(0);
  let passwordLength = 0;

  for (const line of formatData) {
    const [key, value] = line.split(": ");

    switch (key) {
      case "Seed":
        initPass = value;
        break;
      case "Password start":
        startPosition = BigInt(value) + BigInt(100000000000000);
        break;
      case "Password length":
        passwordLength = Number(value);
        break;
    }
  }

  const seedLength = BigInt(initPass.length);

  const getCharAt = (index: bigint): string => {
    let position = index;

    while (position >= seedLength) {
      const blockStart = (k: bigint) =>
        seedLength + (k * (k + BigInt(1))) / BigInt(2);

      let low = BigInt(0);
      let high = BigInt(1);

      while (blockStart(high) <= position) {
        high *= BigInt(2);
      }

      while (low + BigInt(1) < high) {
        const mid = (low + high) / BigInt(2);

        if (blockStart(mid) <= position) {
          low = mid;
        } else {
          high = mid;
        }
      }

      const k = low;
      const offset = position - blockStart(k);

      position = BigInt(2) * k - offset;
    }

    return initPass[Number(position)];
  };

  let result = "";

  for (let i = 0; i < passwordLength; i++) {
    result += getCharAt(startPosition - BigInt(1) + BigInt(i));
  }

  return result;
};
