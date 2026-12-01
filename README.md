# 🎄 Advent of Code

My solutions to [Advent of Code](https://adventofcode.com/) challenges, written primarily in **TypeScript**.

Advent of Code is an annual programming event featuring daily puzzles focused on:

- Algorithm design
- Data parsing and manipulation
- Problem-solving and optimization
- Simulations
- Graph algorithms
- Mathematical reasoning

## 📁 Repository Structure

Each year has its own directory containing its solutions and related files.

```text
advent-of-code/
├── 2024/
│   └── ... (previous solution structure)
│
├── 2025/
│   └── ... (previous solution structure)
│
└── 2026/
    ├── src/
    │   ├── services/
    │   │   ├── data-service.ts
    │   │   ├── read-data.ts
    │   │   ├── data-helpers.ts
    │   │   └── index.ts
    │   │
    │   ├── day-1/
    │   │   ├── day-1-part-1.ts
    │   │   ├── day-1-part-2.ts
    │   │   └── data/
    │   │       ├── data.txt
    │   │       └── testData.txt
    │   │
    │   └── day-2/
    │       └── ...
    │
    └── ...
```

### Solution Naming Convention

Starting with 2026, each daily challenge follows this naming convention:

- `day-X-part-1.ts` – Solution for Part One.
- `day-X-part-2.ts` – Solution for Part Two.

Each day also has its own `data` directory containing:

- `data.txt` – Personal puzzle input.
- `testData.txt` – Example or test input.

## 🛠 Technologies

**Main language:**
- TypeScript

**Tools:**
- Node.js
- Yarn
- ts-node

## ⚙️ Shared Utilities

Starting with 2026, common functionality is organized inside `src/services/`.

| Utility | Description |
|---|---|
| `read-data.ts` | Reads puzzle input files |
| `data-helpers.ts` | Reusable data parsing and manipulation functions |
| `data-service.ts` | Fetches Advent of Code puzzle input |
| `index.ts` | Centralized exports |

Available data helpers include:

- `toLines()`
- `toNumbers()`
- `toCharacters()`
- `toMatrix()`
- `countOccurrences()`
- `sortOccurrences()`
- `uniqueValues()`
- `getCell()`
- `isInsideMatrix()`

## 🚀 Running Solutions

Run a solution using the project's configured scripts.

```bash
yarn start
```

Generate a new daily challenge structure:

```bash
yarn generate 1
```

Replace `1` with the desired Advent of Code day (1–25).

## 📅 Progress

Solutions are organized by year:

- [2024](./2024)
- [2025](./2025)
- [2026](./2026)

More solutions will be added as I work through the challenges.

---

⭐ Built with TypeScript and a love for problem-solving.
