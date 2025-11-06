import type { Instruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';

export interface TreeItem<T extends TreeItem<any> = TreeItem<any>> {
  id: string;
  children?: T[];
}

export type TreeState = {
  lastAction: TreeAction | null;
  data: TreeItem[];
};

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
