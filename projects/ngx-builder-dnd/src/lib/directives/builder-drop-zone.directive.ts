import { AfterViewInit, Directive, ElementRef, HostListener, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import { dropTargetForElements, monitorForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { BaseEventPayload, ElementDragPayload, ElementDragType } from '@atlaskit/pragmatic-drag-and-drop/dist/types/internal-types';
import { extractInstruction, type Instruction, attachInstruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';
import { TreeItem } from '../models/tree-state.model';
import { BehaviorSubject } from 'rxjs';
import { DropOperations } from '../models/drop-operations.model';
import { DragState, isDraggableData } from '../models/draggable-item.model';
import { BuilderBlocksSandbox } from '../sandboxes/builder-blocks.sandbox';
import { BuilderBlockHoverService } from '../services/builder-block-hover.service';
import { parentDropZone } from '../utils/builder-blocks.util';
import { isBlockData } from '../models/builder-blocks.model';
import { Edge, attachClosestEdge, extractClosestEdge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';
import { ClickOutsideDirective } from './click-outside.directive';

@Directive({
  selector: '[ngxBuilderDropZone]',
})
export class BuilderDropZoneDirective<T extends TreeItem<any>> extends ClickOutsideDirective implements OnInit, AfterViewInit, OnChanges {
  @Input() list: T[] = [];
  @Input() createItem: (source: ElementDragPayload) => T;
  @Input() allowedBlocks: Array<string | number> | undefined;
  @Input() dropIndicatorHostRef: HTMLElement;
  @Input() operations: DropOperations = {
    'reorder-after': 'available',
  };

  @HostListener('mouseover', ['$event'])
  onMouseOver(event: MouseEvent): void {
    if (this.isTouchDevice) return;
    const hoveredBlock = this.findBuilderBlock(event.target as HTMLElement);

    this.hoverService.setHoveredBlock(hoveredBlock);
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.hoverService.setHoveredBlock(null);
  }

  dropTarget$ = new BehaviorSubject<DragState>('idle');
  closestEdge$ = new BehaviorSubject<Edge | null>(null);

  private cleanup: (() => void) | null = null;

  constructor(
    private hostRef: ElementRef<HTMLElement>,
    protected override el: ElementRef,
    private hoverService: BuilderBlockHoverService,
    public builderBlocksSandbox: BuilderBlocksSandbox,
  ) {
    super(el);
  }

  ngOnInit(): void {
    if (!this.list) {
      throw new Error(`[ngxBuilderDropZone] Missing required Input: 'list'`);
    }

    this.builderBlocksSandbox.setList(this.list);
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
      this.builderBlocksSandbox.setList(this.list);
    }
  }

  override emitClickOutside(): void {
    this.hoverService.setHoveredBlock(null);
  }

  override emitClickInside(): void {
    const hoveredBlock = this.findBuilderBlock(event.target as HTMLElement);

    this.hoverService.setHoveredBlock(hoveredBlock);
  }

  private onDropItem(args: BaseEventPayload<ElementDragType>): void {
    const { location, source } = args;

    // Didn't drop on anything
    if (!location.current.dropTargets.length) {
      return;
    }

    // Dropped a new item from the settings bar
    if (isDraggableData(source.data)) {
      if (!this.createItem) {
        throw new Error(`[ngxBuilderDropZone] Missing required Input: 'createItem'`);
      }

      const newBlock = this.createItem(source);

      const target = location.current.dropTargets[0];
      const targetId = target.data['id'] as string;

      const instruction: Instruction | null = extractInstruction(target.data);

      if (instruction !== null) {
        this.builderBlocksSandbox.dispatch({
          type: 'add',
          instruction,
          item: newBlock,
          itemId: newBlock.id,
          targetId,
        });
      }

      return;
    }

    // Moved an existing block
    if (isBlockData(source.data)) {
      const itemId = source.data.id as string;

      const target = location.current.dropTargets[0];
      const targetId = target.data['id'] as string;

      const instruction: Instruction | null = extractInstruction(target.data);

      if (instruction !== null) {
        this.builderBlocksSandbox.dispatch({
          type: 'instruction',
          instruction,
          itemId,
          targetId,
        });
      }
    }
  }

  private findBuilderBlock(target: HTMLElement): HTMLElement | null {
    return target.closest(`[${this.hoverService.BUILDER_BLOCK_ATTR}]`);
  }

  private isValidDragData(data: Record<string, unknown>): boolean {
    return isDraggableData(data) || isBlockData(data);
  }

  private canDrop(data: Record<string, unknown>): boolean {
    if (!this.allowedBlocks) return true;

    let isAllowedItem = false;

    if (isDraggableData(data)) {
      isAllowedItem = this.allowedBlocks.some((allowedBlock) => allowedBlock === data.type);
    }

    if (isBlockData(data)) {
      isAllowedItem = this.allowedBlocks.some((allowedBlock) => allowedBlock === data.type);
    }

    return isAllowedItem;
  }

  override onDestroy(): void {
    this.cleanup?.();
  }
}
