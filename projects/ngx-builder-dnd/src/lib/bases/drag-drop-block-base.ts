import { BlockTreeItem, getBlockData } from '../models/builder-blocks.model';
import { draggable } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import { Edge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';
import { setCustomNativeDragPreview } from '@atlaskit/pragmatic-drag-and-drop/element/set-custom-native-drag-preview';
import { ComponentRef, Type, ViewContainerRef } from '@angular/core';
import { DragItemPreviewComponent } from '../components/drag-item-preview/drag-item-preview.component';
import { BaseDropBlock } from './base-drop-block';
import { DropOperations } from '../models/drop-operations.model';
import { PreviewComponent } from '../models/preview_component.model';

export abstract class DragDropBlockBase<T extends BlockTreeItem<any, any>> extends BaseDropBlock<T> {
  abstract containerRef: ViewContainerRef;
  abstract customDragHandleElement: HTMLElement;
  abstract override allowedBlocks: Array<string | number> | undefined;
  abstract useBrowserPreview: boolean;
  abstract customPreviewComponent?: Type<PreviewComponent<T>>;

  private previewComponentRef?: ComponentRef<any>;

  protected setupDraggable(handle?: HTMLElement): ReturnType<typeof draggable> {
    return draggable({
      element: handle ?? this.customDragHandleElement ?? this.element,
      getInitialData: () => getBlockData(this.block),
      ...(!this.useBrowserPreview && {
        onGenerateDragPreview: ({ nativeSetDragImage }) => {
          setCustomNativeDragPreview({
            nativeSetDragImage,
            render: ({ container }) => {
              if (this.previewComponentRef) {
                this.previewComponentRef.destroy();
                this.previewComponentRef = undefined;
              }

              if (this.customPreviewComponent) {
                const cmpRef = this.containerRef.createComponent(this.customPreviewComponent);

                cmpRef.setInput('data', this.block);
                container.appendChild(cmpRef.location.nativeElement);
                this.previewComponentRef = cmpRef;
              } else {
                const cmpRef: ComponentRef<DragItemPreviewComponent> = this.containerRef.createComponent(DragItemPreviewComponent);

                cmpRef.setInput('icon', this.block.previewIcon);
                container.appendChild(cmpRef.location.nativeElement);
                this.previewComponentRef = cmpRef;
              }
            },
          });
        },
      }),
      onDragStart: () => {
        this._dropTarget$.next('is-dragging');
        this._isDragging$.next(true);
      },
      onDrop: () => {
        this._dropTarget$.next('idle');
        this._isDragging$.next(false);
        this.cleanupPreview();
      },
    });
  }

  protected override getDropEdges(): Edge[] {
    return ['top', 'bottom'];
  }

  protected override getDropOperations(): DropOperations {
    return {
      'reorder-before': 'available',
      'reorder-after': 'available',
    };
  }

  protected shouldHandleDrag(): boolean {
    return true;
  }

  protected combineDragDrop(handle?: HTMLElement): ReturnType<typeof combine> {
    this.init();

    return combine(this.setupDraggable(handle), this.setupDropTarget());
  }

  private cleanupPreview(): void {
    if (this.previewComponentRef) {
      this.previewComponentRef.destroy();
      this.previewComponentRef = undefined;
    }
  }
}
