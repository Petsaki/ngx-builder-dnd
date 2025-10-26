import { AfterViewInit, Directive, ElementRef, Input, OnDestroy, OnInit, Renderer2, Type, ViewContainerRef } from '@angular/core';
import { BlockTreeItem } from '../models/builder-blocks.model';
import { Subscription } from 'rxjs';
import { DragDropZone } from '../core/drag-drop-zone';
import { PreviewComponent } from '../models/preview_component.model';

@Directive({
  selector: '[ngxDragDropZone]',
})
export class DragDropZoneDirective<T extends BlockTreeItem> extends DragDropZone<T> implements OnInit, AfterViewInit, OnDestroy {
  @Input('ngxDragDropZone') block!: T;
  @Input() allowedBlocks!: Array<string | number> | undefined;
  @Input() customDragHandleElement: HTMLElement;
  @Input() customPreviewComponent?: Type<PreviewComponent<T>>;

  private _useBrowserPreview = false;

  @Input('useBrowserPreview')
  get useBrowserPreview(): boolean {
    return this._useBrowserPreview;
  }

  set useBrowserPreview(value: boolean | string) {
    this._useBrowserPreview = '' + value !== 'false';
  }

  private subs = new Subscription();

  private readonly draggingClass = 'ngx-builder-drop-zone__is-dragging';
  element: HTMLElement;
  containerRef: ViewContainerRef;
  handle: HTMLElement;

  private cleanup: (() => void) | null = null;

  constructor(
    private el: ElementRef<HTMLElement>,
    private viewContainerRef: ViewContainerRef,
    private renderer: Renderer2,
  ) {
    super();
  }

  ngOnInit(): void {
    if (!this.block) {
      throw Error('DraggableBlockDirective: No block provided.');
    }

    this.element = this.el.nativeElement;
    this.containerRef = this.viewContainerRef;

    this.monitorDragState();
  }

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

  ngAfterViewInit(): void {
    this.cleanup = this.combineDragDrop(this.handle);
  }

  ngOnDestroy(): void {
    this.cleanup?.();
    this.subs.unsubscribe();
  }
}
