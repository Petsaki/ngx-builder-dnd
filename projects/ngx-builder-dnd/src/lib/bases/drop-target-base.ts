import { BlockTreeItem } from '../models/builder-blocks.model';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import { Edge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';
import { BaseDropBlock } from './base-drop-block';
import { DropOperations } from '../models/drop-operations.model';

export abstract class DropTargetBase<T extends BlockTreeItem<any, any>> extends BaseDropBlock<T> {
  abstract override allowedBlocks: Array<string | number> | undefined;

  protected override getDropEdges(): Edge[] {
    return !this.block.children?.length ? ['top'] : [];
  }

  protected override getDropOperations(): DropOperations {
    return {
      ...(!this.block.children?.length && { combine: 'available' }),
    };
  }

  protected combineDragDrop(): ReturnType<typeof combine> {
    this.init();

    return combine(this.setupDropTarget());
  }

  protected shouldHandleDrag(): boolean {
    return !this.block.children?.length;
  }
}
