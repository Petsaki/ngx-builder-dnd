/** The current state of a drag operation. */
export type DragState = 'idle' | 'is-dragging' | 'preview' | 'is-dragging-over';

const dragSourceKey = '__dragSource__' as const;

/** The data attached to a drag source. */
export type DragSourceData<TType> = {
  /** Type identifier of the dragged item. */
  type: TType;
  /** Optional image src shown during dragging. */
  imageUrl?: string;
};

type DragSourceItem<T extends DragSourceData<any>> = T & {
  [dragSourceKey]: true;
};

/** Creates a drag source item with a hidden identifying property. */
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

/** Checks if a record is a valid drag source item. */
export function isDragSourceItem<T extends DragSourceData<any> = DragSourceData<any>>(data: Record<string | symbol, unknown>): data is T {
  return data[dragSourceKey] === true;
}
