import { AfterViewInit, Directive, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';
import { DndTreeItem } from '../models/dnd-item.model';
import { DropZone } from '../core/drop-zone';

/**
 * Defines a valid **drop target** within the drag-and-drop system.
 *
 * This directive marks an element as a **droppable container** that can receive
 * drag items of compatible types.
 *
 * **Important:** This directive requires the following input
 *  - `item` input representing the draggable data.
 *
 * If the `item` is not provided, an error will be thrown at runtime.
 *
 * ### Example:
 *
 * ```html
 * <div [ngxDropZone]="myItem" [allowedItems]="['text', 'image']">
 *   Drop items here
 * </div>
 * ```
 */
@Directive({
  selector: '[ngxDropZone]',
})
export class DropZoneDirective<T extends DndTreeItem> extends DropZone<T> implements OnInit, AfterViewInit, OnDestroy {
  @Input('ngxDropZone') item!: T;
  @Input() allowedItems!: Array<string | number> | undefined;

  element!: HTMLElement;

  private cleanup: (() => void) | null = null;

  constructor(private el: ElementRef<HTMLElement>) {
    super();
  }

  ngOnInit(): void {
    if (!this.item) {
      throw new Error('DropZoneDirective: No item input provided');
    }

    this.element = this.el.nativeElement;
  }

  ngAfterViewInit(): void {
    this.cleanup = this.combineDragDrop();
  }

  ngOnDestroy(): void {
    this.cleanup?.();
  }
}
