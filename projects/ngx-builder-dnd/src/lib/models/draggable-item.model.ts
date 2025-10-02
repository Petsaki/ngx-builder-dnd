export type DragState = 'idle' | 'is-dragging' | 'preview' | 'is-dragging-over';

const draggableItemKey = '__draggableItem__' as const;

export type TDraggableData<TType> = {
  type: TType;
  icon?: string;
};

export type DraggableData<T extends TDraggableData<any>> = T & {
  [draggableItemKey]: true;
};

export function getDraggableData<T extends TDraggableData<any>>(item: T): DraggableData<T> {
  const copy = { ...item } as DraggableData<T>;

  Object.defineProperty(copy, draggableItemKey, {
    value: true,
    enumerable: false,
    configurable: false,
    writable: false,
  });

  return copy;
}

export function isDraggableData<T extends TDraggableData<any> = TDraggableData<any>>(data: Record<string | symbol, unknown>): data is T {
  return data[draggableItemKey] === true;
}
