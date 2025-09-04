export const blockKey = Symbol('builderBlockType');

export type TBlockData<T> = {
  name: string | T;
  previewIcon: string;
};

export type BlockData<T, F> = TBlockData<T> & {
  [blockKey]: F;
};

export type BlockTreeItem<T, F, Child extends BlockData<any, any> = any> = BlockData<T, F> & {
  id: string;
  children: Child[];
};

export function isBlockData<T = any, F = any>(data: unknown): data is BlockTreeItem<T, F> {
  return typeof data === 'object' && data !== null && blockKey in data;
}
