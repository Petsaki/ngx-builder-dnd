import { TreeItem } from './tree-state.model';

const blockKey = '__builderBlockType__' as const;

export type TBlockData<T, TType> = {
  name: string | T;
  type: TType;
  previewIcon?: string;
};

export type BlockData<T extends TBlockData<any, any>> = T & {
  [blockKey]: true;
};

export type BlockTreeItem<T, F, Child extends BlockData<TBlockData<any, any>> = any> = TBlockData<T, F> & TreeItem<Child>;

export function getBlockData<T extends TBlockData<any, any>>(item: T): Record<string, unknown> {
  const copy = { ...item };

  Object.defineProperty(copy, blockKey, {
    value: true,
    enumerable: false,
    configurable: false,
    writable: false,
  });

  return copy;
}

export function isBlockData<T = any, F = any>(data: unknown): data is BlockTreeItem<T, F> {
  return data[blockKey] === true;
}
