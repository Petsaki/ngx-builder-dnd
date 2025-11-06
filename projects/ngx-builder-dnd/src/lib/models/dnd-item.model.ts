import { TreeItem } from './tree-state.model';

const dndItemKey = '__dndItem__' as const;

export type DndItemData<TType> = {
  type: TType;
  previewIcon?: string;
};

export type DndItem<T extends DndTreeItem> = T & {
  [dndItemKey]: true;
};

export type DndTreeItem<F extends DndItemData<any> = DndItemData<any>, Child extends DndItemData<any> = DndItemData<any>> = F & TreeItem<DndTreeItem<Child>>;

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

export function isDndItem(data: unknown): data is DndTreeItem {
  return data[dndItemKey] === true;
}
