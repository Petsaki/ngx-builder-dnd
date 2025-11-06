import { AfterViewInit, Directive, ElementRef, HostListener, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import { dropTargetForElements, monitorForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { BaseEventPayload, ElementDragPayload, ElementDragType } from '@atlaskit/pragmatic-drag-and-drop/dist/types/internal-types';
import { extractInstruction, type Instruction, attachInstruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';
import { TreeItem } from '../models/tree-state.model';
import { BehaviorSubject } from 'rxjs';
import { DropOperations } from '../models/drop-operations.model';
import { DragState, isDragSourceItem } from '../models/drag-source.model';
import { TreeStateService } from '../services/tree-state.service';
import { ItemHoverService } from '../services/item-hover.service';
import { parentDropZone } from '../utils/tree.utils';
import { isDndItem } from '../models/dnd-item.model';
import { Edge, attachClosestEdge, extractClosestEdge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';
import { ClickOutsideDirective } from './click-outside.directive';
import { isTouchDevice } from '../utils/device.utils';

@Directive({
  selector: '[ngxDropList]',
})
export class DropListDirective<T extends TreeItem<any>> extends ClickOutsideDirective implements OnInit, AfterViewInit, OnChanges {
  @Input() list: T[] = [];
  @Input() createItem: (source: ElementDragPayload) => T;
  @Input() allowedItems: Array<string | number> | undefined;
  @Input() dropIndicatorHostRef: HTMLElement;
  @Input() operations: DropOperations = {
    'reorder-after': 'available',
  };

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

  dropTarget$ = new BehaviorSubject<DragState>('idle');
  closestEdge$ = new BehaviorSubject<Edge | null>(null);

  private cleanup: (() => void) | null = null;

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

  ngAfterViewInit(): void {
    const element = this.hostRef.nativeElement;

    this.cleanup = combine(
      monitorForElements({
        canMonitor: ({ source }) => this.isValidDragData(source.data),
        onDrop: this.onDropItem.bind(this),
      }),
      dropTargetForElements({
        element,
        canDrop: ({ source }) => this.canDrop(source.data),
        getIsSticky: () => false,
        getData: ({ input, element }) => {
          const edge = attachClosestEdge(
            { id: parentDropZone },
            {
              input,
              element: this.dropIndicatorHostRef ?? element,
              allowedEdges: ['top', 'bottom'],
            },
          );

          const instruction = attachInstruction(
            { id: parentDropZone },
            {
              input,
              element,
              operations: this.operations,
            },
          );

          return { ...edge, ...instruction };
        },
        onDragStart: () => {},
        onDragEnter: ({ location, self }) => {
          this.closestEdge$.next(location.current.dropTargets.length === 1 ? extractClosestEdge(self.data) : null);
          this.dropTarget$.next(location.current.dropTargets.length === 1 ? 'is-dragging-over' : null);
        },
        onDrag: ({ location, self }) => {
          this.closestEdge$.next(location.current.dropTargets.length === 1 ? extractClosestEdge(self.data) : null);

          if (location.current.dropTargets.length === 1 && this.dropTarget$.value !== 'is-dragging-over') {
            this.dropTarget$.next('is-dragging-over');
          } else if (location.current.dropTargets.length > 1 && this.dropTarget$.value !== null) {
            this.dropTarget$.next(null);
          }
        },
        onDropTargetChange: () => {},
        onDragLeave: () => {
          this.closestEdge$.next(null);
          this.dropTarget$.next('idle');
        },
        onDrop: () => {
          this.closestEdge$.next(null);
          this.dropTarget$.next('idle');
        },
      }),
    );
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['list']?.currentValue) {
      this.treeStateService.setList(this.list);
    }
  }

  override emitClickOutside(): void {
    this.hoverService.setHoveredItem(null);
  }

  override emitClickInside(element: HTMLElement): void {
    this.hoverService.hoveredElement = element;
    const hoveredItem = this.findClosestItem(element);

    this.hoverService.setHoveredItem(hoveredItem);
  }

  private onDropItem(args: BaseEventPayload<ElementDragType>): void {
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

      const newItem = this.createItem(source);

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

  private canDrop(data: Record<string, unknown>): boolean {
    if (!this.allowedItems) return true;

    let isAllowedItem = false;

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
  }
}
