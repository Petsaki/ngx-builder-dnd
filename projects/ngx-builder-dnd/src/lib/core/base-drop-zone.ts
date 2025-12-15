import { BehaviorSubject, distinctUntilChanged, Observable } from 'rxjs';
import { DndTreeItem, isDndItem } from '../models/dnd-item.model';
import { dropTargetForElements, ElementDragPayload, type ElementDropTargetGetFeedbackArgs } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { attachInstruction, extractInstruction, type Instruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';
import { attachClosestEdge, Edge, extractClosestEdge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';
import { DragState, isDragSourceItem, DragSourceData } from '../models/drag-source.model';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import { DropOperations } from '../models/drop-operations.model';
import { DndStateManager } from './dnd-state.manager';
import { inferAxis } from '../utils/axis.util';

/**
 * Abstract base class for a drop zone.
 * Handles drag-and-drop interactions, state tracking, and edge detection.
 */
export abstract class BaseDropZone<T extends DndTreeItem> {
  /** Host element of the drop zone. */
  abstract element: HTMLElement;
  /** Item associated with this drop zone. */
  abstract item: T;
  /** Allowed item types for this drop zone. **Called repeatedly during drag** */
  abstract allowedItems: Array<string | number> | undefined;

  private readonly itemClass = 'ngx-drag-list--item';

  /**
   * Manages the drag-and-drop state, including drop target, instruction, and closest edge information.
   * Provides observables to track and update the drag state.
   */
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

  /** Returns the edges that this drop zone will accept.
   *
   * **Called repeatedly during drag.**
   */
  protected getDropEdges(args: ElementDropTargetGetFeedbackArgs): Edge[] {
    return ['top', 'bottom'];
  }

  /** Returns available drop operations for this drop zone.
   *
   * **Called repeatedly during drag.**
   */
  protected getDropOperations(args: ElementDropTargetGetFeedbackArgs): DropOperations {
    return {
      'reorder-before': 'available',
      'reorder-after': 'available',
    };
  }

  /** Determines whether the drop zone should currently handle drag source.
   *
   * Called repeatedly while the item is dragged over the drop target.
   */
  protected shouldHandleDrag(source: ElementDragPayload): boolean {
    return true;
  }

  /**
   * Determines whether a drag item can be dropped on this zone.
   *
   * Called repeatedly while the item is dragged over the drop target.
   *
   * @param source - The drag payload containing data about the item being dragged.
   * @returns True if the item is allowed, false otherwise.
   */
  private canDrop(source: ElementDragPayload): boolean {
    if (!this.shouldHandleDrag(source)) return false;

    if (!this.allowedItems) return true;

    let isAllowedItem = false;

    const data = source.data;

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
      getData: (args) => {
        const { element, input } = args;

        const data = { type: this.item.type, id: this.item.id };

        const edge = attachClosestEdge(null, {
          element: this.element,
          input,
          allowedEdges: this.getDropEdges(args),
        });

        const instruction = attachInstruction(null, {
          input,
          element,
          operations: this.getDropOperations(args),
          axis: inferAxis(this.getDropEdges(args)),
        });

        return { ...data, ...edge, ...instruction };
      },

      canDrop: ({ source }): boolean => {
        return this.canDrop(source);
      },
      onDragEnter: ({ self, source }) => {
        const data = source.data;

        if (isDndItem(data) && data.id === this.item.id) return;

        this.stateManager.updateClosestEdge(extractClosestEdge(self.data));
        this.stateManager.updateDropTarget('is-dragging-over');
        this.stateManager.updateInstruction(extractInstruction(self.data));
      },

      onDragLeave: () => {
        this.stateManager.updateDropTarget('idle');
        this.clearDragInteraction();
      },

      onDrop: () => {
        this.stateManager.updateDropTarget('idle');
        this.clearDragInteraction();
      },

      onDrag: ({ self, location, source }) => {
        if (location.current.dropTargets[0].element !== self.element) {
          this.clearDragInteraction();

          return;
        }

        const data = source.data;

        if (isDndItem(data) && data.id === this.item.id) return;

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
