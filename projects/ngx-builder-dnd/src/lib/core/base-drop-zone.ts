import { BehaviorSubject, Observable } from 'rxjs';
import { DndTreeItem, isDndItem } from '../models/dnd-item.model';
import { dropTargetForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { attachInstruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';
import { attachClosestEdge, Edge, extractClosestEdge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';
import { DragState, isDragSourceItem, DragSourceData } from '../models/drag-source.model';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import { DropOperations } from '../models/drop-operations.model';

export abstract class BaseDropZone<T extends DndTreeItem> {
  abstract element: HTMLElement;
  abstract block: T;
  abstract allowedBlocks: Array<string | number> | undefined;

  private readonly itemClass = 'ngx-drag-list--item';

  protected _dropTarget$ = new BehaviorSubject<DragState>('idle');
  protected _isDragging$ = new BehaviorSubject<boolean>(false);
  protected _closestEdge$ = new BehaviorSubject<Edge | null>(null);

  get dropTarget$(): Observable<DragState> {
    return this._dropTarget$.asObservable();
  }

  get isDragging$(): Observable<boolean> {
    return this._isDragging$.asObservable();
  }

  get closestEdge$(): Observable<Edge | null> {
    return this._closestEdge$.asObservable();
  }

  protected init(): void {
    this.element.classList.add(this.itemClass);
  }

  protected getDropEdges(): Edge[] {
    return ['top', 'bottom'];
  }

  protected getDropOperations(): DropOperations {
    return {
      'reorder-before': 'available',
      'reorder-after': 'available',
    };
  }

  protected abstract shouldHandleDrag(): boolean;

  protected canDrop(data: Record<string, unknown>): boolean {
    if (!this.allowedBlocks) return true;

    if (!this.getDropEdges()?.length) return false;

    let isAllowedItem = false;

    if (isDragSourceItem<DragSourceData<any>>(data)) {
      isAllowedItem = this.allowedBlocks.some((allowedBlock) => allowedBlock === data.type);
    }

    if (isDndItem(data)) {
      isAllowedItem = this.allowedBlocks.some((allowedBlock) => allowedBlock === data.type);
    }

    return isAllowedItem;
  }

  protected setupDropTarget(): ReturnType<typeof dropTargetForElements> {
    return dropTargetForElements({
      element: this.element,

      getData: ({ input, element }) => {
        const edge = attachClosestEdge(
          { id: this.block.type },
          {
            element: this.element,
            input,
            allowedEdges: this.getDropEdges(),
          },
        );

        const instruction = attachInstruction(
          { id: this.block.id },
          {
            input,
            element,
            operations: this.getDropOperations(),
          },
        );

        return { ...edge, ...instruction };
      },

      canDrop: ({ source }): boolean => {
        return this.canDrop(source.data);
      },
      onDragEnter: ({ self }) => {
        this._closestEdge$.next(this.shouldHandleDrag() ? extractClosestEdge(self.data) : null);
        this._dropTarget$.next('is-dragging-over');
      },

      onDragLeave: () => {
        this._dropTarget$.next('idle');
        this._closestEdge$.next(null);
      },

      onDrop: () => {
        this._dropTarget$.next('idle');
        this._closestEdge$.next(null);
      },

      onDrag: ({ self, location }) => {
        if (!this.shouldHandleDrag()) {
          this._closestEdge$.next(null);

          return;
        }

        if (location.current.dropTargets[0].element !== self.element) {
          this._closestEdge$.next(null);

          return;
        }

        const edge = extractClosestEdge(self.data);

        if (this._dropTarget$.value === 'is-dragging-over' && this._closestEdge$.value === edge) {
          return;
        }

        this._closestEdge$.next(edge);
      },

      getIsSticky: () => false,
    });
  }

  protected abstract combineDragDrop(): ReturnType<typeof combine>;
}
