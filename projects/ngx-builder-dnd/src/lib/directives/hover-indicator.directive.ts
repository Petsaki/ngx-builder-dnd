import { Directive, ElementRef, Self, OnDestroy, OnInit, Optional, Renderer2 } from '@angular/core';
import { BehaviorSubject, Observable, Subject, takeUntil } from 'rxjs';
import { ItemSelectionService } from '../services/item-selection.service';
import { DragDropZoneDirective } from './drag-drop-zone.directive';
import { DndTreeItem } from '../models/dnd-item.model';
import { ItemHoverService } from '../services/item-hover.service';
import { DropZoneDirective } from './drop-zone.directive';

/**
 * Visually responds to **hover and selection events**
 * within drag-and-drop lists or zones.
 *
 * It works in coordination with `ItemHoverService` and `ItemSelectionService`
 * to apply CSS classes when an element is hovered or selected.
 *
 * **Important:** This directive requires the following providers on the same element:
 *  - Either `DragDropZoneDirective` or `DropZoneDirective`
 *
 * If any of these are missing, an error will be thrown at runtime.
 *
 * ### Example:
 * ```html
 * <div [ngxDragDropZone]="item" ngxHoverIndicator>
 *   Hoverable item
 * </div>
 * ```
 */
@Directive({
  selector: '[ngxHoverIndicator]',
})
export class HoverIndicatorDirective implements OnInit, OnDestroy {
  private readonly element: HTMLElement;
  private readonly hoverClass = 'ngx-drag-list--item__is-hovered';
  private readonly activeClass = 'ngx-drag-list--item__is-active';

  private _isHovered$ = new BehaviorSubject<boolean>(false);
  private readonly _destroy$ = new Subject<void>();

  private isSelected = false;
  private zoneDirective: DragDropZoneDirective<DndTreeItem> | DropZoneDirective<DndTreeItem>;

  get isHovered$(): Observable<boolean> {
    return this._isHovered$;
  }

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    private itemSelectionService: ItemSelectionService,
    private hoverService: ItemHoverService,
    @Optional() @Self() private dragDropZoneDirective?: DragDropZoneDirective<DndTreeItem>,
    @Optional() @Self() private dropZoneDirective?: DropZoneDirective<DndTreeItem>,
  ) {
    this.element = el.nativeElement;
  }

  ngOnInit(): void {
    this.zoneDirective = this.dragDropZoneDirective ?? this.dropZoneDirective;

    if (!this.zoneDirective) {
      throw Error('HoverIndicatorDirective: No compatible directive found. (DragDropZoneDirective or DropZoneDirective)');
    }

    this.el.nativeElement.setAttribute(this.hoverService.ITEM_HOVER_ATTR, '');

    this.subscribeToItemSelection();

    // Observe hover events and apply classes accordingly
    this.hoverService.hovered$.pipe(takeUntil(this._destroy$)).subscribe((hoveredEl) => {
      const isHovered = hoveredEl === this.el.nativeElement;

      if (isHovered) {
        this.renderer.addClass(this.element, this.hoverClass);
        this._isHovered$.next(true);
      } else {
        this.clearHoverState();
      }
    });
  }

  /** Subscribes to item selection state changes to apply active styling. */
  subscribeToItemSelection(): void {
    this.itemSelectionService.selectedItem$.pipe(takeUntil(this._destroy$)).subscribe((selectedItem) => {
      if (selectedItem?.itemId === this.zoneDirective.item.id) {
        this.isSelected = true;
        this.renderer.addClass(this.element, this.hoverClass);
        this.renderer.addClass(this.element, this.activeClass);
      } else {
        this.isSelected = false;
        this.clearHoverState();
        this.renderer.removeClass(this.element, this.activeClass);
      }
    });
  }

  /** Clears the hover visual state if the element is not selected. */
  private clearHoverState(): void {
    if (!this.isSelected) {
      this.renderer.removeClass(this.element, this.hoverClass);
    }

    this._isHovered$.next(false);
  }

  ngOnDestroy(): void {
    this._destroy$.next();
    this._destroy$.complete();
  }
}
