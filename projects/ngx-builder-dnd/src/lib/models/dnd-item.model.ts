import { TreeItem } from './tree-state.model';

const dndItemKey = '__dndItem__' as const;

/** The base data for a drag-and-drop item. */
export type DndItemData<TType> = {
  /** Type identifier of the item. */
  type: TType;
  /** Optional image url displayed in preview mode. */
  imageUrl?: string;
};

type DndItem<T extends DndTreeItem> = T & {
  [dndItemKey]: true;
};

/** Represents a tree item with drag-and-drop metadata. */
export type DndTreeItem<F extends DndItemData<any> = DndItemData<any>, Child extends DndItemData<any> = DndItemData<any>> = F & TreeItem<DndTreeItem<Child>>;

/** Creates a DnD item with a hidden identifying property. */
export function getDndItem<T extends DndTreeItem>(item: T): DndItem<T> & Record<string, unknown> {
  const copy = { ...item } as DndItem<T> & Record<string, unknown>;

  Object.defineProperty(copy, dndItemKey, {
    value: true,
    enumerable: false,
    configurable: false,
    writable: false,
  });

  return copy;
}

/** Checks if a given object is a valid DnD item. */
export function isDndItem(data: unknown): data is DndTreeItem {
  return data[dndItemKey] === true;
}
