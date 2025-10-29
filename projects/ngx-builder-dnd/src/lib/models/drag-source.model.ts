export type DragState = 'idle' | 'is-dragging' | 'preview' | 'is-dragging-over';

const dragSourceKey = '__dragSource__' as const;

export type DragSourceData<TType> = {
  type: TType;
  icon?: string;
};

export type DragSourceItem<T extends DragSourceData<any>> = T & {
  [dragSourceKey]: true;
};

export function getDragSourceItem<T extends DragSourceData<any>>(item: T): DragSourceItem<T> {
  const copy = { ...item } as DragSourceItem<T>;

  Object.defineProperty(copy, dragSourceKey, {
    value: true,
    enumerable: false,
    configurable: false,
    writable: false,
  });

  return copy;
}

export function isDragSourceItem<T extends DragSourceData<any> = DragSourceData<any>>(data: Record<string | symbol, unknown>): data is T {
  return data[dragSourceKey] === true;
}
