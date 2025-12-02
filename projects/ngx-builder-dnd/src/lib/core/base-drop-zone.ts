import { BehaviorSubject, distinctUntilChanged, Observable } from 'rxjs';
import { DndTreeItem, isDndItem } from '../models/dnd-item.model';
import { dropTargetForElements, type ElementDropTargetEventBasePayload } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { attachInstruction, extractInstruction, type Instruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';
import { attachClosestEdge, Edge, extractClosestEdge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';
import { DragState, isDragSourceItem, DragSourceData } from '../models/drag-source.model';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import { DropOperations } from '../models/drop-operations.model';
import { DndStateManager } from './dnd-state.manager';

/**
 * Abstract base class for a drop zone.
 * Handles drag-and-drop interactions, state tracking, and edge detection.
 */
export abstract class BaseDropZone<T extends DndTreeItem> {
  /** Host element of the drop zone. */
  abstract element: HTMLElement;
  /** Item associated with this drop zone. */
  abstract item: T;
  /** Allowed item types for this drop zone. */
  abstract allowedItems: Array<string | number> | undefined;

  private readonly itemClass = 'ngx-drag-list--item';

  protected stateManager = new DndStateManager();

  protected _isDragging$ = new BehaviorSubject<boolean>(false);

  /** Observable for the current drag state. */
  get dropTarget$(): Observable<DragState> {
    return this.stateManager.dropTarget$;
  }

  /** Observable for the current instruction state while dragging. */
  get instruction$(): Observable<Instruction | null> {
    return this.stateManager.instruction$;
  }

  /** Observable for the dragging state. */
  get isDragging$(): Observable<boolean> {
    return this._isDragging$.pipe(distinctUntilChanged());
  }

  /** Observable for the closest edge being hovered. */
  get closestEdge$(): Observable<Edge | null> {
    return this.stateManager.closestEdge$;
  }

  /** Initializes the drop zone element with default classes. */
  protected init(): void {
    this.element.classList.add(this.itemClass);
  }

  /** Returns the edges that this drop zone will accept. */
  protected getDropEdges(): Edge[] {
    return ['top', 'bottom'];
  }

  /** Returns available drop operations for this drop zone. */
  protected getDropOperations(): DropOperations {
    return {
      'reorder-before': 'available',
      'reorder-after': 'available',
    };
  }

  /** Determines if the drop zone should currently handle drag events. */
  protected abstract shouldHandleDrag(args: ElementDropTargetEventBasePayload): boolean;

  /**
   * Determines whether a drag item can be dropped on this zone.
   * @param data - Data from the drag item.
   * @returns True if the item is allowed, false otherwise.
   */
  protected canDrop(data: Record<string, unknown>): boolean {
    if (!this.allowedItems) return true;

    if (!this.getDropEdges()?.length) return false;

    let isAllowedItem = false;

    if (isDragSourceItem<DragSourceData<any>>(data)) {
      isAllowedItem = this.allowedItems.some((allowedItem) => allowedItem === data.type);
    }

    if (isDndItem(data)) {
      isAllowedItem = this.allowedItems.some((allowedItem) => allowedItem === data.type);
    }

    return isAllowedItem;
  }

  /**
   * Sets up the drop target with drag-and-drop event handlers.
   * @returns The configured drop target instance.
   */
  protected setupDropTarget(): ReturnType<typeof dropTargetForElements> {
    return dropTargetForElements({
      element: this.element,

      getData: ({ input, element }) => {
        const edge = attachClosestEdge(
          { id: this.item.type },
          {
            element: this.element,
            input,
            allowedEdges: this.getDropEdges(),
          },
        );

        const instruction = attachInstruction(
          { id: this.item.id },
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
      onDragEnter: (args) => {
        this.stateManager.updateClosestEdge(this.shouldHandleDrag(args) ? extractClosestEdge(args.self.data) : null);
        this.stateManager.updateDropTarget('is-dragging-over');
        this.stateManager.updateInstruction(this.shouldHandleDrag(args) ? extractInstruction(args.self.data) : null);
      },

      onDragLeave: () => {
        this.stateManager.updateDropTarget('idle');
        this.clearDragInteraction();
      },

      onDrop: () => {
        this.stateManager.updateDropTarget('idle');
        this.clearDragInteraction();
      },

      onDrag: (args) => {
        const { self, location } = args;

        if (!this.shouldHandleDrag(args)) {
          this.clearDragInteraction();

          return;
        }

        if (location.current.dropTargets[0].element !== self.element) {
          this.clearDragInteraction();

          return;
        }

        this.stateManager.updateClosestEdge(extractClosestEdge(self.data));
        this.stateManager.updateInstruction(extractInstruction(self.data));
      },

      getIsSticky: () => false,
    });
  }

  private clearDragInteraction(): void {
    this.stateManager.updateClosestEdge(null);
    this.stateManager.updateInstruction(null);
  }

  /** Abstract method to combine drag-and-drop behavior. */
  protected abstract combineDragDrop(): ReturnType<typeof combine>;

  protected destroySubjects(): void {
    this.stateManager.destroy();
    this._isDragging$.complete();
  }
}
