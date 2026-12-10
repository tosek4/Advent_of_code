const DIRECTIONS = [
  [-1, 0], // U
  [1, 0], // D
  [0, -1], // L
  [0, 1], // R
] as const;

// --------------------------------------------------
// Priority queue (min heap)
// --------------------------------------------------

class MinHeap {
  private heap: SearchNode[] = [];

  get size(): number {
    return this.heap.length;
  }

  push(node: SearchNode): void {
    this.heap.push(node);

    let index = this.heap.length - 1;

    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);

      if (this.compare(this.heap[parent], this.heap[index]) <= 0) {
        break;
      }

      [this.heap[parent], this.heap[index]] = [
        this.heap[index],
        this.heap[parent],
      ];

      index = parent;
    }
  }

  pop(): SearchNode | undefined {
    if (this.heap.length === 0) return undefined;

    const result = this.heap[0];
    const last = this.heap.pop()!;

    if (this.heap.length === 0) return result;

    this.heap[0] = last;

    let index = 0;

    while (true) {
      const left = index * 2 + 1;
      const right = index * 2 + 2;

      let smallest = index;

      if (
        left < this.heap.length &&
        this.compare(this.heap[left], this.heap[smallest]) < 0
      ) {
        smallest = left;
      }

      if (
        right < this.heap.length &&
        this.compare(this.heap[right], this.heap[smallest]) < 0
      ) {
        smallest = right;
      }

      if (smallest === index) break;

      [this.heap[index], this.heap[smallest]] = [
        this.heap[smallest],
        this.heap[index],
      ];

      index = smallest;
    }

    return result;
  }

  private compare(a: SearchNode, b: SearchNode): number {
    return a.f - b.f || a.h - b.h;
  }
}

// --------------------------------------------------
// Extract positions
// --------------------------------------------------

import { SearchNode, State } from "../types";

export function findPositions(matrix: string[][], symbol: string): number[] {
  const positions: number[] = [];
  const cols = matrix[0].length;

  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < cols; col++) {
      if (matrix[row][col] === symbol) {
        positions.push(row * cols + col);
      }
    }
  }

  return positions.sort((a, b) => a - b);
}

// --------------------------------------------------
// Prepare the grid
// --------------------------------------------------

export function prepareGrid(matrix: string[][]) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const cellCount = rows * cols;

  // next[cell][direction]
  // -1 means movement is blocked.
  const next = new Int32Array(cellCount * 4);
  next.fill(-1);

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (matrix[row][col] === "#") continue;

      const cell = row * cols + col;

      for (let d = 0; d < 4; d++) {
        const [dr, dc] = DIRECTIONS[d];

        const nr = row + dr;
        const nc = col + dc;

        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) {
          continue;
        }

        if (matrix[nr][nc] === "#") continue;

        next[cell * 4 + d] = nr * cols + nc;
      }
    }
  }

  return { next, cellCount };
}

// --------------------------------------------------
// Precalculate distances from every shelter
// --------------------------------------------------

export function calculateShelterDistances(
  next: Int32Array,
  cellCount: number,
  shelters: number[],
): number[][] {
  return shelters.map((shelter) => {
    const distances = new Int32Array(cellCount);
    distances.fill(-1);

    const queue = new Int32Array(cellCount);

    let head = 0;
    let tail = 0;

    queue[tail++] = shelter;
    distances[shelter] = 0;

    while (head < tail) {
      const cell = queue[head++];

      for (let d = 0; d < 4; d++) {
        const neighbor = next[cell * 4 + d];

        if (neighbor === -1) continue;
        if (distances[neighbor] !== -1) continue;

        distances[neighbor] = distances[cell] + 1;
        queue[tail++] = neighbor;
      }
    }

    return Array.from(distances);
  });
}

// --------------------------------------------------
// Minimum bottleneck assignment heuristic
// --------------------------------------------------

export function calculateHeuristic(
  positions: State,
  shelterDistances: number[][],
): number {
  const count = positions.length;

  // All possible finite assignment distances.
  const candidates = new Set<number>();

  for (const position of positions) {
    for (const distances of shelterDistances) {
      const distance = distances[position];

      if (distance >= 0) {
        candidates.add(distance);
      }
    }
  }

  const sorted = [...candidates].sort((a, b) => a - b);

  // Check whether a perfect matching exists
  // when every assigned distance is <= limit.
  function canMatch(limit: number): boolean {
    const matched = new Int32Array(count);
    matched.fill(-1);

    function assign(robot: number, seen: boolean[]): boolean {
      for (let shelter = 0; shelter < count; shelter++) {
        if (seen[shelter]) continue;

        const distance = shelterDistances[shelter][positions[robot]];

        if (distance < 0 || distance > limit) continue;

        seen[shelter] = true;

        if (matched[shelter] === -1 || assign(matched[shelter], seen)) {
          matched[shelter] = robot;
          return true;
        }
      }

      return false;
    }

    for (let robot = 0; robot < count; robot++) {
      if (!assign(robot, Array(count).fill(false))) {
        return false;
      }
    }

    return true;
  }

  // Binary search for the smallest feasible maximum distance.
  let left = 0;
  let right = sorted.length - 1;
  let answer = Infinity;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const limit = sorted[mid];

    if (canMatch(limit)) {
      answer = limit;
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }

  return answer;
}

// --------------------------------------------------
// Move all robots simultaneously
// --------------------------------------------------

export function moveRobots(
  positions: State,
  direction: number,
  next: Int32Array,
  cellCount: number,
): State {
  const occupied = new Int32Array(cellCount);
  occupied.fill(-1);

  positions.forEach((position, index) => {
    occupied[position] = index;
  });

  const targets = new Int32Array(positions.length);
  const canMove = new Uint8Array(positions.length);

  for (let i = 0; i < positions.length; i++) {
    const target = next[positions[i] * 4 + direction];

    targets[i] = target;
    canMove[i] = target !== -1 ? 1 : 0;
  }

  // Block robots whose destination is occupied by
  // another robot that cannot move.
  let changed = true;

  while (changed) {
    changed = false;

    for (let i = 0; i < positions.length; i++) {
      if (!canMove[i]) continue;

      const occupyingRobot = occupied[targets[i]];

      if (occupyingRobot !== -1 && !canMove[occupyingRobot]) {
        canMove[i] = 0;
        changed = true;
      }
    }
  }

  const result = positions.map((position, i) =>
    canMove[i] ? targets[i] : position,
  );

  // Robot order does not matter.
  result.sort((a, b) => a - b);

  return result;
}

// --------------------------------------------------
// A* search
// --------------------------------------------------

export function solveRegion(matrix: string[][]): number {
  const robots = findPositions(matrix, "@");
  const shelters = findPositions(matrix, "S");

  if (robots.length !== shelters.length) {
    throw new Error("Robot and shelter counts do not match");
  }

  const shelterSet = new Set(shelters);

  const { next, cellCount } = prepareGrid(matrix);

  const shelterDistances = calculateShelterDistances(next, cellCount, shelters);

  function isGoal(state: State): boolean {
    return state.every((position) => shelterSet.has(position));
  }

  function getKey(state: State): string {
    return state.join(",");
  }

  if (isGoal(robots)) return 0;

  const startH = calculateHeuristic(robots, shelterDistances);

  if (!Number.isFinite(startH)) {
    return -1;
  }

  const open = new MinHeap();

  const startKey = getKey(robots);

  open.push({
    state: robots,
    key: startKey,
    g: 0,
    h: startH,
    f: startH,
  });

  // Best known number of instructions for each state.
  const bestG = new Map<string, number>();

  bestG.set(startKey, 0);

  let explored = 0;

  while (open.size > 0) {
    const current = open.pop()!;

    // Ignore outdated queue entries.
    if (current.g !== bestG.get(current.key)) {
      continue;
    }

    explored++;

    if (isGoal(current.state)) {
      console.log("Explored states:", explored);
      return current.g;
    }

    // Try U, D, L, R.
    for (let direction = 0; direction < 4; direction++) {
      const nextState = moveRobots(current.state, direction, next, cellCount);

      const nextKey = getKey(nextState);
      const nextG = current.g + 1;

      const previousG = bestG.get(nextKey);

      if (previousG !== undefined && previousG <= nextG) {
        continue;
      }

      bestG.set(nextKey, nextG);

      if (isGoal(nextState)) {
        return nextG;
      }

      const h = calculateHeuristic(nextState, shelterDistances);

      if (!Number.isFinite(h)) continue;

      open.push({
        state: nextState,
        key: nextKey,
        g: nextG,
        h,
        f: nextG + h,
      });
    }
  }

  return -1;
}
