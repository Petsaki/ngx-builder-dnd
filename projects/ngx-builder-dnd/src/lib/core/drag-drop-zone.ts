import { DndTreeItem, getDndItem } from '../models/dnd-item.model';
import { draggable, type ElementDropTargetEventBasePayload } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import { Edge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';
import { setCustomNativeDragPreview } from '@atlaskit/pragmatic-drag-and-drop/element/set-custom-native-drag-preview';
import { ComponentRef, Type, ViewContainerRef } from '@angular/core';
import { DragPreviewComponent } from '../components/drag-preview/drag-preview.component';
import { BaseDropZone } from './base-drop-zone';
import { DropOperations } from '../models/drop-operations.model';
import { PreviewComponent } from '../models/preview-component.model';

/**
 * Abstract drop zone that supports drag-and-drop.
 * Extends BaseDropZone to provide draggable behavior and combines drag + drop targets.
 */
export abstract class DragDropZone<T extends DndTreeItem> extends BaseDropZone<T> {
  /** Container reference used to attach drag preview components. */
  abstract containerRef: ViewContainerRef;
  /** Optional custom drag handle element inside the zone. */
  abstract customDragHandleElement: HTMLElement;
  abstract override allowedItems: Array<string | number> | undefined;
  /** Whether to use the browser-native drag preview. */
  abstract useBrowserPreview: boolean;
  /** Optional Angular component used as custom drag preview. */
  abstract previewComponent?: Type<PreviewComponent<T>>;

  private previewComponentRef?: ComponentRef<any>;

  /**
   * Sets up the draggable behavior for this drop zone.
   * @param handle Optional element to use as drag handle.
   * @returns Configured draggable instance.
   */
  protected setupDraggable(handle?: HTMLElement): ReturnType<typeof draggable> {
    return draggable({
      element: handle ?? this.customDragHandleElement ?? this.element,
      getInitialData: () => getDndItem(this.item),
      ...(!this.useBrowserPreview && {
        onGenerateDragPreview: ({ nativeSetDragImage }) => {
          setCustomNativeDragPreview({
            nativeSetDragImage,
            render: ({ container }) => {
              if (this.previewComponentRef) {
                this.previewComponentRef.destroy();
                this.previewComponentRef = undefined;
              }

              if (this.previewComponent) {
                const cmpRef = this.containerRef.createComponent(this.previewComponent);

                cmpRef.setInput('data', this.item);
                container.appendChild(cmpRef.location.nativeElement);
                this.previewComponentRef = cmpRef;
              } else {
                const cmpRef: ComponentRef<DragPreviewComponent> = this.containerRef.createComponent(DragPreviewComponent);

                cmpRef.setInput('imageUrl', this.item.imageUrl);
                container.appendChild(cmpRef.location.nativeElement);
                this.previewComponentRef = cmpRef;
              }
            },
          });
        },
      }),
      onDragStart: () => {
        this.stateManager.updateDropTarget('is-dragging');
        this._isDragging$.next(true);
      },
      onDrop: () => {
        this.stateManager.updateDropTarget('idle');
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

  protected shouldHandleDrag(args: ElementDropTargetEventBasePayload): boolean {
    return true;
  }

  protected combineDragDrop(handle?: HTMLElement): ReturnType<typeof combine> {
    this.init();

    return combine(this.setupDraggable(handle), this.setupDropTarget());
  }

  /** Cleans up the current drag preview component if it exists. */
  private cleanupPreview(): void {
    if (this.previewComponentRef) {
      this.previewComponentRef.destroy();
      this.previewComponentRef = undefined;
    }
  }
}
