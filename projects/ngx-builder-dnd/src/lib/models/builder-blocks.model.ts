import { TreeItem } from './tree-state.model';

const blockKey = '__builderBlockType__' as const;

export type TBlockData<TType> = {
  type: TType;
  previewIcon?: string;
};

export type BlockData<T extends TBlockData<any>> = T & {
  [blockKey]: true;
};

export type BlockTreeItem<F, Child extends BlockData<TBlockData<any>> = any> = BlockData<TBlockData<F>> & TreeItem<Child>;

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

export function isBlockData<T = any>(data: unknown): data is BlockTreeItem<T> {
  return data[blockKey] === true;
}
