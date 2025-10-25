import { TreeItem } from './tree-state.model';

const blockKey = '__builderBlockType__' as const;

export type TBlockData<TType> = {
  type: TType;
  previewIcon?: string;
};

export type BlockData<T extends TBlockData<any>> = T & {
  [blockKey]: true;
};

export type BlockTreeItem<F extends TBlockData<any> = TBlockData<any>, Child extends TBlockData<any> = TBlockData<any>> = F & TreeItem<BlockTreeItem<Child>>;

export function getBlockData<T extends TBlockData<any>>(item: T): Record<string, unknown> {
  const copy = { ...item };

  Object.defineProperty(copy, blockKey, {
    value: true,
    enumerable: false,
    configurable: false,
    writable: false,
  });

  return copy;
}

export function isBlockData(data: unknown): data is BlockTreeItem {
  return data[blockKey] === true;
}
