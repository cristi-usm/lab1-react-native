export type ItemId = string;

export type Item = {
  id: ItemId;
  name: string;
  emoji?: string; 
};

export type Resource = Item & {
  spawnable: true; 
};

export type Recipe = {
  id: string;
  name: string;
  output: Item & { isFinal?: boolean };
  pattern: (ItemId | null)[][]; 
  disabled?: boolean;
};

export type Slot = {
  item: Item | null;
};

export type DragData =
  | { kind: "spawn"; itemId: ItemId }
  | { kind: "inventory"; index: number; itemId: ItemId }
  | { kind: "craft"; index: number; itemId: ItemId };
