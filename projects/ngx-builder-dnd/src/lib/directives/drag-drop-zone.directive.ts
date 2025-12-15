import { AfterViewInit, Directive, ElementRef, Input, OnDestroy, OnInit, Renderer2, Type, ViewContainerRef } from '@angular/core';
import { DndTreeItem } from '../models/dnd-item.model';
import { Subscription } from 'rxjs';
import { DragDropZone } from '../core/drag-drop-zone';
import { PreviewComponent } from '../models/preview-component.model';
import { NgxBooleanInput, ngxCoerceBooleanProperty } from '../utils/boolean-property.util';

/**
 * Defines a draggable zone for tree items within the drag-and-drop `DragListComponent`.
 *
 * Manages drag handles, item previews, and allowed item types, and automatically applies
 * visual classes while an item is being dragged.
 *
 * **Important:** This directive requires the following input
 *  - `item` input representing the draggable data.
 *
 * If the `item` is not provided, an error will be thrown at runtime.
 *
 * Use the provided lifecycle hooks (`onInit`, `afterViewInit`, `onDestroy`)
 * instead of Angular's native lifecycle hooks
 *
 * ### Example:
 *
 * ```html
 * <div
 *  [ngxDragDropZone]="myItem"
 *  [allowedItems]="['text', 'image']"
 * >
 *  Draggable and droppable item
 * </div>
 * ```
 */
@Directive({
  selector: '[ngxDragDropZone]',
})
export class DragDropZoneDirective<T extends DndTreeItem> extends DragDropZone<T> implements OnInit, AfterViewInit, OnDestroy {
  @Input('ngxDragDropZone') item!: T;
  @Input() allowedItems!: Array<string | number> | undefined;
  @Input() customDragHandleElement: HTMLElement;
  @Input() previewComponent?: Type<PreviewComponent<T>>;

  private _useBrowserPreview = false;

  @Input()
  get useBrowserPreview(): boolean {
    return this._useBrowserPreview;
  }

  set useBrowserPreview(value: NgxBooleanInput) {
    this._useBrowserPreview = ngxCoerceBooleanProperty(value);
  }

  private subs = new Subscription();

  private readonly draggingClass = 'ngx-drag-list__is-dragging';
  element: HTMLElement;
  containerRef: ViewContainerRef;
  handle: HTMLElement;

  private cleanup: (() => void) | null = null;

  constructor(
    protected el: ElementRef<HTMLElement>,
    protected viewContainerRef: ViewContainerRef,
    protected renderer: Renderer2,
  ) {
    super();
  }

  /** Optional hook for subclasses during OnInit. */
  protected onInit(): void {}

  ngOnInit(): void {
    if (!this.item) {
      throw Error('DragDropZoneDirective: No item provided.');
    }

    this.element = this.el.nativeElement;
    this.containerRef = this.viewContainerRef;

    this.monitorDragState();
    this.onInit();
  }

  /**
   * Subscribes to drag state changes and toggles the CSS class
   * indicating whether this element is currently being dragged.
   */
  private monitorDragState(): void {
    const sub = this.isDragging$.subscribe((state) => {
      if (state) {
        this.renderer.addClass(this.el.nativeElement, this.draggingClass);
      } else {
        this.renderer.removeClass(this.el.nativeElement, this.draggingClass);
      }
    });

    this.subs.add(sub);
  }

  /** Optional hook for subclasses during AfterViewInit. */
  protected afterViewInit(): void {}

  /**
   * Combines drag and drop functionality after view initialization.
   * Optionally accepts a custom drag handle element.
   */
  ngAfterViewInit(): void {
    this.cleanup = this.combineDragDrop(this.handle);
    this.afterViewInit();
  }

  /** Optional hook for subclasses during OnDestroy. */
  protected onDestroy(): void {}

  ngOnDestroy(): void {
    this.onDestroy();
    this.destroySubjects();
    this.cleanup?.();
    this.subs.unsubscribe();
  }
}
