import { Directive, ElementRef, Input, OnDestroy, OnInit, Optional, Renderer2, Self } from '@angular/core';
import { HoverIndicatorDirective } from './hover-indicator.directive';
import { DragDropZoneDirective } from './drag-drop-zone.directive';
import { DndTreeItem } from '../models/dnd-item.model';
import { DropZoneDirective } from './drop-zone.directive';
import { ItemSelectionService } from '../services/item-selection.service';
import { Subject, takeUntil } from 'rxjs';
import { NgxBooleanInput, ngxCoerceBooleanProperty } from '../utils/boolean-property.util';

/**
 * Base directive for managing item actions (e.g., edit, delete, clone) on drag/drop items.
 *
 * This directive listens to hover state and double-click events, showing or hiding
 * the associated UI component. It must be extended by a concrete directive that
 * implements `showComponent()` and `hideComponent()`.
 *
 * **Important:** This directive requires the following providers on the same element:
 *  - `HoverIndicatorDirective`
 *  - Either `DragDropZoneDirective` or `DropZoneDirective`
 *
 * If any of these are missing, an error will be thrown at runtime.
 *
 * ### Example:
 * For a concrete example of usage, see `ActionMenuDirective`,
 * which extends this abstract directive.
 */
@Directive()
export abstract class AbstractItemActionsDirective implements OnInit, OnDestroy {
  protected _disabledDbClick = false;

  /** Enable/Disable double-click selection */
  @Input()
  get disabledDbClick(): boolean {
    return this._disabledDbClick;
  }

  set disabledDbClick(value: NgxBooleanInput) {
    this._disabledDbClick = ngxCoerceBooleanProperty(value);

    if (this._disabledDbClick && this.removeDblClickListener) {
      this.removeDblClickListener();
      this.removeDblClickListener = undefined;
    } else if (!this._disabledDbClick && !this.removeDblClickListener) {
      this.setDbClickListener();
    }
  }

  protected removeDblClickListener?: () => void;
  /** Reference to the associated drag/drop directive (DragDropZone or DropZone). */
  protected zoneDirective: DragDropZoneDirective<DndTreeItem> | DropZoneDirective<DndTreeItem>;

  protected readonly _destroy$ = new Subject<void>();

  constructor(
    protected el: ElementRef<HTMLElement>,
    protected renderer: Renderer2,
    protected itemSelectionService: ItemSelectionService,
    @Optional() @Self() protected hoverIndicatorDirective: HoverIndicatorDirective,
    @Optional() @Self() protected dragDropZoneDirective: DragDropZoneDirective<DndTreeItem>,
    @Optional() @Self() protected dropZoneDirective?: DropZoneDirective<DndTreeItem>,
  ) {
    this.zoneDirective = this.dragDropZoneDirective ?? this.dropZoneDirective;

    if (!this.zoneDirective) {
      throw Error('AbstractItemActionsDirective: No compatible directive found. (DragDropZoneDirective or DropZoneDirective)');
    }

    if (!this.hoverIndicatorDirective) {
      throw Error('No provider found for HoverIndicatorDirective.');
    }

    this.setDbClickListener();
  }

  /** Subscribes to hover state and shows/hides the component accordingly. */
  ngOnInit(): void {
    this.hoverIndicatorDirective.isHovered$.pipe(takeUntil(this._destroy$)).subscribe((isHovered) => {
      if (isHovered) {
        this.showComponent();
      } else {
        this.hideComponent();
      }
    });

    this.onInit();
  }

  /** Attaches a double-click listener for item selection. */
  setDbClickListener(): void {
    this.removeDblClickListener = this.renderer.listen(this.el.nativeElement, 'dblclick', (event: MouseEvent) => {
      event.stopPropagation();
      this.itemSelectionService.selectItem(this.zoneDirective.item.id, this.el.nativeElement);
    });
  }

  /** Show the action UI component */
  protected abstract showComponent(): void;
  /** Hide the action UI component */
  protected abstract hideComponent(): void;

  /** Optional hook for subclasses during OnInit. */
  protected onInit(): void {}

  /** Optional hook for subclasses during OnDestroy. */
  protected onDestroy(): void {}

  ngOnDestroy(): void {
    this._destroy$.next();
    this._destroy$.complete();
    this.onDestroy();
  }
}
