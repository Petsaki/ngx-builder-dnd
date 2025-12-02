import { DndTreeItem } from '../models/dnd-item.model';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import { Edge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';
import { BaseDropZone } from './base-drop-zone';
import { DropOperations } from '../models/drop-operations.model';
import { type ElementDropTargetEventBasePayload } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';

/**
 * Abstract drop zone for non-draggable tree items.
 * Extends BaseDropZone and provides drop-only behavior.
 */
export abstract class DropZone<T extends DndTreeItem> extends BaseDropZone<T> {
  abstract override allowedItems: Array<string | number> | undefined;

  protected override getDropEdges(): Edge[] {
    return !this.item.children?.length ? ['top'] : [];
  }

  protected override getDropOperations(): DropOperations {
    return {
      ...(!this.item.children?.length && { combine: 'available' }),
    };
  }

  protected combineDragDrop(): ReturnType<typeof combine> {
    this.init();

    return combine(this.setupDropTarget());
  }

  protected shouldHandleDrag(args: ElementDropTargetEventBasePayload): boolean {
    return !this.item.children?.length;
  }
}
