import { readFile } from "./readData";

type FileInfo = {
  id: number;
  start: number;
  size: number;
};

export const DayPlus9 = async () => {
  const dataRead = "src/day-9/data/data.txt";

  const formatData = (await readFile(dataRead)).trim().split("").map(Number);

  const disk: (number | null)[] = [];
  const files: FileInfo[] = [];

  let id = 0;
  let position = 0;

  for (let i = 0; i < formatData.length; i++) {
    const size = formatData[i];

    if (i % 2 === 0) {
      files.push({
        id,
        start: position,
        size,
      });

      disk.push(...Array(size).fill(id));
      id++;
    } else {
      disk.push(...Array(size).fill(null));
    }

    position += size;
  }

  for (let f = files.length - 1; f >= 0; f--) {
    const file = files[f];

    if (file.size === 0) continue;

    for (let i = 0; i <= file.start - file.size; i++) {
      let freeSpace = true;

      for (let j = 0; j < file.size; j++) {
        if (disk[i + j] !== null) {
          freeSpace = false;
          break;
        }
      }

      if (freeSpace) {
        for (let j = 0; j < file.size; j++) {
          disk[i + j] = file.id;
          disk[file.start + j] = null;
        }

        break;
      }
    }
  }

  let checksum = 0;

  for (let i = 0; i < disk.length; i++) {
    const block = disk[i];
    if (block !== null) {
      checksum += block * i;
    }
  }

  return checksum;
};
