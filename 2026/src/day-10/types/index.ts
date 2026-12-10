export type State = number[];

export type SearchNode = {
  state: State;
  key: string;
  g: number;
  h: number;
  f: number;
};
