import type { Instruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';

/** A node in a hierarchical tree structure. */
export interface TreeItem<T extends TreeItem<any> = TreeItem<any>> {
  /** Unique identifier of the tree item. */
  id: string;

  /** Optional array of child tree items. */
  children?: T[];
}

/** The state of the tree, including data and last executed action. */
export type TreeState = {
  /** The most recent action performed on the tree, if any. */
  lastAction: TreeAction | null;

  /** Root-level items of the tree. */
  data: TreeItem[];
};

/** An action that can be performed on a tree. */
export type TreeAction =
  | {
      type: 'instruction';
      instruction: Instruction;
      itemId: string;
      targetId: string;
    }
  | {
      type: 'add';
      instruction: Instruction;
      itemId: string;
      targetId: string;
      item: TreeItem;
    }
  | {
      type: 'toggle';
      itemId: string;
    }
  | {
      type: 'expand';
      itemId: string;
    }
  | {
      type: 'collapse';
      itemId: string;
    }
  | { type: 'modal-move'; itemId: string; targetId: string; index: number };
