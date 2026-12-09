export type Instruction =
  | {
      type: "absolute";
      name: string;
      x: number;
      y: number;
    }
  | {
      type: "relative";
      name: string;
      x: number;
      y: number;
      reference: string;
    }
  | {
      type: "between";
      name: string;
      first: string;
      second: string;
    };

export type Equation = Float64Array;
