export type DragState = 'idle' | 'is-dragging' | 'preview' | 'is-dragging-over';

const draggableItemKey = '__draggableItem__' as const;

export type TDraggableData<TType, TId> = {
  id: TId;
  type: TType;
  icon?: string;
  tooltip?: string;
};

export type DraggableData<T extends TDraggableData<any, any>> = T & {
  [draggableItemKey]: true;
};

export function getDraggableData<T extends TDraggableData<any, any>>(item: T): DraggableData<T> {
  const copy = { ...item } as DraggableData<T>;

  Object.defineProperty(copy, draggableItemKey, {
    value: true,
    enumerable: false,
    configurable: false,
    writable: false,
  });

  return copy;
}

export function isDraggableData<T extends TDraggableData<any, any> = TDraggableData<any, any>>(data: Record<string | symbol, unknown>): data is T {
  return data[draggableItemKey] === true;
}
