export type DragState = 'idle' | 'is-dragging' | 'preview' | 'is-dragging-over';

const draggableItemKey = Symbol('draggableItem');

export type TDraggableData<TType, TId> = {
  type: TType;
  id: TId;
  icon: string;
  tooltip?: string;
};

export type DraggableData<T extends TDraggableData<any, any>> = T & {
  [draggableItemKey]: true;
};

export function getDraggableData<T extends TDraggableData<any, any>>(draggableItem: T): DraggableData<T> {
  return { [draggableItemKey]: true, ...draggableItem };
}

export function isDraggableData<T extends TDraggableData<any, any> = TDraggableData<any, any>>(data: Record<string | symbol, unknown>): data is T {
  return data[draggableItemKey] === true;
}
