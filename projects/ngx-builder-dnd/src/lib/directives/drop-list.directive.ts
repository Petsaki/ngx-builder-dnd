import { AfterViewInit, Directive, ElementRef, HostListener, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import { dropTargetForElements, ElementDragPayload, monitorForElements, type ElementDropTargetEventBasePayload } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { extractInstruction, type Instruction, attachInstruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';
import { TreeItem } from '../models/tree-state.model';
import { Observable } from 'rxjs';
import { DropOperations } from '../models/drop-operations.model';
import { DragState, isDragSourceItem } from '../models/drag-source.model';
import { TreeStateService } from '../services/tree-state.service';
import { ItemHoverService } from '../services/item-hover.service';
import { parentDropZone } from '../utils/tree.utils';
import { isDndItem } from '../models/dnd-item.model';
import { Edge, attachClosestEdge, extractClosestEdge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';
import { ClickOutsideDirective } from './click-outside.directive';
import { isTouchDevice } from '../utils/device.utils';
import { DndStateManager } from '../core/dnd-state.manager';
import { inferAxis } from '../utils/axis.util';

/**
 * Provides a **droppable list container** for draggable tree items.
 *
 * The `DropListDirective` integrates with Atlaskit's `pragmatic-drag-and-drop` utilities
 * and coordinates drag/drop behavior for lists of `TreeItem`s. It supports:
 * - Reordering existing tree items
 * - Creating new items from drag sources
 * - Hover state management for better user feedback
 *
 * **Important:** This directive requires the following input
 *  - `list` input representing the draggable data.
 *
 * If the `list` is not provided, an error will be thrown at runtime.
 *
 * ### Example:
 * ```html
 * <div
 *   ngxDropList
 *   [list]="list"
 *   [createItem]="createItem"
 *   [allowedItems]="allowedItems">
 *   <!-- List content -->
 * </div>
 * ```
 */
@Directive({
  selector: '[ngxDropList]',
})
export class DropListDirective<T extends TreeItem<any>> extends ClickOutsideDirective implements OnInit, AfterViewInit, OnChanges {
  /** The list of items managed by this drop zone. */
  @Input() list: T[] = [];
  /** Function to create a new item when a new element is dropped in. Required for external drops. */
  @Input() createItem: (args: ElementDropTargetEventBasePayload) => T;
  /** List of allowed item types that can be dropped. **Called repeatedly during drag** */
  @Input() allowedItems: Array<string | number> | undefined;
  /** Optional DOM element used as the host for drop indicators. */
  @Input() dropIndicatorHostRef: HTMLElement;
  /** Allowed edges used to determine the closest drop position. **Called repeatedly during drag** */
  @Input() allowedEdges: Edge[] = ['top', 'bottom'];

  @HostListener('mouseover', ['$event'])
  onMouseOver(event: MouseEvent): void {
    if (isTouchDevice) return;
    const hoveredItem = this.findClosestItem(event.target as HTMLElement);

    this.hoverService.setHoveredItem(hoveredItem);
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.hoverService.setHoveredItem(null);
  }

  protected stateManager = new DndStateManager();

  private cleanup: (() => void) | null = null;

  /** Observable for the current drag state. */
  get dropTarget$(): Observable<DragState> {
    return this.stateManager.dropTarget$;
  }

  /** Observable for the current instruction state while dragging. */
  get instruction$(): Observable<Instruction | null> {
    return this.stateManager.instruction$;
  }

  /** Observable for the closest edge being hovered. */
  get closestEdge$(): Observable<Edge | null> {
    return this.stateManager.closestEdge$;
  }

  constructor(
    private hostRef: ElementRef<HTMLElement>,
    protected override el: ElementRef,
    private hoverService: ItemHoverService,
    public treeStateService: TreeStateService,
  ) {
    super(el);
  }

  ngOnInit(): void {
    if (!this.list) {
      throw new Error(`[ngxDropList] Missing required Input: 'list'`);
    }

    this.treeStateService.setList(this.list);
  }

  /**
   * After the view initializes, sets up monitoring and drop-target behavior using Atlaskit’s DnD system.
   */
  ngAfterViewInit(): void {
    const element = this.hostRef.nativeElement;

    this.cleanup = combine(
      monitorForElements({
        canMonitor: ({ source }) => this.isValidDragData(source.data),
        onDrop: this.onDropItem.bind(this),
      }),
      dropTargetForElements({
        element,
        canDrop: ({ source }) => this.canDrop(source),
        getIsSticky: () => false,
        getData: ({ input, element }) => {
          const data = { id: parentDropZone };

          const edge = attachClosestEdge(null, {
            input,
            element: this.dropIndicatorHostRef ?? element,
            allowedEdges: this.allowedEdges,
          });

          const instruction = attachInstruction(null, {
            input,
            element: this.dropIndicatorHostRef ?? element,
            operations: this.getOperationsFromList(),
            axis: inferAxis(this.allowedEdges),
          });

          return { ...data, ...edge, ...instruction };
        },
        onDragStart: () => {},
        onDragEnter: ({ location, self }) => {
          this.stateManager.updateClosestEdge(location.current.dropTargets.length === 1 ? extractClosestEdge(self.data) : null);
          this.stateManager.updateInstruction(location.current.dropTargets.length === 1 ? extractInstruction(self.data) : null);
          this.stateManager.updateDropTarget(location.current.dropTargets.length === 1 ? 'is-dragging-over' : null);
        },
        onDrag: ({ location, self }) => {
          this.stateManager.updateClosestEdge(location.current.dropTargets.length === 1 ? extractClosestEdge(self.data) : null);
          this.stateManager.updateInstruction(location.current.dropTargets.length === 1 ? extractInstruction(self.data) : null);

          if (location.current.dropTargets.length === 1 && this.stateManager.dropTarget !== 'is-dragging-over') {
            this.stateManager.updateDropTarget('is-dragging-over');
          } else if (location.current.dropTargets.length > 1 && this.stateManager.dropTarget !== null) {
            this.stateManager.updateDropTarget(null);
          }
        },
        onDropTargetChange: () => {},
        onDragLeave: () => {
          this.stateManager.updateClosestEdge(null);
          this.stateManager.updateInstruction(null);
          this.stateManager.updateDropTarget('idle');
        },
        onDrop: () => {
          this.stateManager.updateClosestEdge(null);
          this.stateManager.updateInstruction(null);
          this.stateManager.updateDropTarget('idle');
        },
      }),
    );
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['list']?.currentValue) {
      this.treeStateService.setList(this.list);
    }
  }

  /** Clears hover state when the user clicks outside the list. */
  override emitClickOutside(): void {
    this.hoverService.setHoveredItem(null);
  }

  /** Updates hover state when clicking inside the list. */
  override emitClickInside(element: HTMLElement): void {
    this.hoverService.hoveredElement = element;
    const hoveredItem = this.findClosestItem(element);

    this.hoverService.setHoveredItem(hoveredItem);
  }

  /** Controls which drop operations are allowed base of the list. */
  private getOperationsFromList(): DropOperations {
    if (this.list.length) {
      return {
        'reorder-after': 'available',
        'reorder-before': 'available',
      };
    }

    return {
      combine: 'available',
    };
  }

  /** Handles drop logic for both new and existing draggable items. */
  private onDropItem(args: ElementDropTargetEventBasePayload): void {
    const { location, source } = args;

    // Didn't drop on anything
    if (!location.current.dropTargets.length) {
      return;
    }

    // Dropped a new item from the settings bar
    if (isDragSourceItem(source.data)) {
      if (!this.createItem) {
        throw new Error(`[ngxDropList] Missing required Input: 'createItem'`);
      }

      const newItem = this.createItem(args);

      const target = location.current.dropTargets[0];
      const targetId = target.data['id'] as string;

      const instruction: Instruction | null = extractInstruction(target.data);

      if (instruction !== null) {
        this.treeStateService.dispatch({
          type: 'add',
          instruction,
          item: newItem,
          itemId: newItem.id,
          targetId,
        });
      }

      return;
    }

    // Moved an existing item
    if (isDndItem(source.data)) {
      const itemId = source.data.id as string;

      const target = location.current.dropTargets[0];
      const targetId = target.data['id'] as string;

      const instruction: Instruction | null = extractInstruction(target.data);

      if (instruction !== null) {
        this.treeStateService.dispatch({
          type: 'instruction',
          instruction,
          itemId,
          targetId,
        });
      }
    }
  }

  private findClosestItem(target: HTMLElement): HTMLElement | null {
    return target.closest(`[${this.hoverService.ITEM_HOVER_ATTR}]`);
  }

  private isValidDragData(data: Record<string, unknown>): boolean {
    return isDragSourceItem(data) || isDndItem(data);
  }

  /** Checks if the dropped item type is allowed within this list. */
  private canDrop(source: ElementDragPayload): boolean {
    if (!this.allowedItems) return true;

    let isAllowedItem = false;

    const data = source.data;

    if (isDragSourceItem(data)) {
      isAllowedItem = this.allowedItems.some((allowedItem) => allowedItem === data.type);
    }

    if (isDndItem(data)) {
      isAllowedItem = this.allowedItems.some((allowedItem) => allowedItem === data.type);
    }

    return isAllowedItem;
  }

  override onDestroy(): void {
    this.cleanup?.();
    this.stateManager.destroy();
  }
}
