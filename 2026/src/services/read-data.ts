import * as fs from "fs/promises";
import * as path from "path";

export const readFile = async (filePath: string): Promise<string> => {
  const absolutePath = path.resolve(filePath);

  try {
    return await fs.readFile(absolutePath, "utf8");
  } catch (error) {
    throw new Error(
      `Error reading file "${filePath}": ${
        error instanceof Error ? error.message : "Unknown error"
      }`,
    );
  }
};
