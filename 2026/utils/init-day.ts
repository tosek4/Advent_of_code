import * as fs from "fs";
import * as path from "path";
import { fetchAdventData } from "../src/services/data-service";

const day = process.argv[2];

if (
  !day ||
  !Number.isInteger(Number(day)) ||
  Number(day) < 1 ||
  Number(day) > 25
) {
  console.error("Please provide a valid Advent of Code day (1-25).");
  process.exit(1);
}

const folderName = `day-${day}`;
const rootPath = path.join(__dirname, "../src");
const folderPath = path.join(rootPath, folderName);
const servicesPath = path.join(rootPath, "services");
const dataFolderPath = path.join(folderPath, "data");

const partOneFileName = `${folderName}-part-1.ts`;
const partTwoFileName = `${folderName}-part-2.ts`;

const dataFilePath = path.join(dataFolderPath, "data.txt");
const testDataFilePath = path.join(dataFolderPath, "testData.txt");

const templatePartOne = `
import { readFile } from "../services/read-data";

export const Day${day}Part1 = async () => {
  const dataRead = "src/${folderName}/data/data.txt";
  const formatData = await readFile(dataRead);

  return 0;
};
`;

const templatePartTwo = `
import { readFile } from "../services/read-data";

export const Day${day}Part2 = async () => {
  const dataRead = "src/${folderName}/data/data.txt";
  const formatData = await readFile(dataRead);

  return 0;
};
`;

const templateReadData = `
import * as fs from "fs/promises";
import * as path from "path";

export const readFile = async (filePath: string): Promise<string> => {
  const absolutePath = path.resolve(filePath);

  try {
    return await fs.readFile(absolutePath, "utf8");
  } catch (error) {
    throw new Error(
      \`Error reading file "\${filePath}": \${
        error instanceof Error ? error.message : "Unknown error"
      }\`
    );
  }
};
`;

const createFileIfNotExists = (
  filePath: string,
  content: string,
  fileName: string,
) => {
  if (fs.existsSync(filePath)) {
    console.log(`File "${fileName}" already exists. Skipping.`);
    return;
  }

  fs.writeFileSync(filePath, content);
  console.log(`File "${fileName}" created.`);
};

const createFolderIfNotExists = (folderPath: string, folderName: string) => {
  if (fs.existsSync(folderPath)) {
    console.log(`Folder "${folderName}" already exists. Skipping.`);
    return;
  }

  fs.mkdirSync(folderPath, { recursive: true });
  console.log(`Folder "${folderName}" created.`);
};

const createDayStructure = async () => {
  try {
    // Create shared services folder
    createFolderIfNotExists(servicesPath, "services");

    // Create shared read-data service
    createFileIfNotExists(
      path.join(servicesPath, "read-data.ts"),
      templateReadData,
      "read-data.ts",
    );

    // Create day folder
    createFolderIfNotExists(folderPath, folderName);

    // Create data folder
    createFolderIfNotExists(dataFolderPath, "data");

    // Create Part 1
    createFileIfNotExists(
      path.join(folderPath, partOneFileName),
      templatePartOne,
      partOneFileName,
    );

    // Create Part 2
    createFileIfNotExists(
      path.join(folderPath, partTwoFileName),
      templatePartTwo,
      partTwoFileName,
    );

    // Create test data
    createFileIfNotExists(testDataFilePath, "", "testData.txt");

    // Fetch Advent of Code input
    if (!fs.existsSync(dataFilePath)) {
      const data = await fetchAdventData(day);

      fs.writeFileSync(dataFilePath, data);
      console.log('File "data.txt" created.');
    } else {
      console.log('File "data.txt" already exists. Skipping.');
    }

    console.log(`Day ${day} project structure created successfully!`);
  } catch (error) {
    console.error("Error:", error instanceof Error ? error.message : error);

    process.exitCode = 1;
  }
};

createDayStructure();
