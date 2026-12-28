export type TileContent =
  | { type: "bomb" }
  | { type: "empty" }
  | { type: "number"; value: number };

export type TileStatus = "covered" | "revealed" | "flagged";

export type Tile = {
  content: TileContent;
  status: TileStatus;
};

export type Minesweeper = {
  rows: number;
  columns: number;
  bombCount: number;
  grid: Tile[][];
};
